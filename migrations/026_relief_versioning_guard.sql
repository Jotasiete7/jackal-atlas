-- ==============================================================================
-- JACKAL ATLAS — MIGRAÇÃO 026: BLINDAGEM DE VERSIONAMENTO E RELEVO 3D
-- 1. Saneia versões duplicadas em relief_commits (mantém o histórico intacto)
-- 2. Adiciona restrição UNIQUE na versão de relief_commits
-- 3. Adiciona trigger de proteção contra downgrade de versão e esvaziamento em relief_state
-- ==============================================================================

-- 1. Saneamento dos dois commits de teste do dia 22/10 que colidiram com v2 e v3
-- O commit do dia 22/10 v2 passa para version = 4
UPDATE public.relief_commits
SET version = 4,
    message = 'Jackal R2 Relief · v0004 (Rascunho de teste)'
WHERE id = '40c6948a-400f-49d5-876d-9a90d356a564' AND version = 2;

-- O commit do dia 22/10 v3 passa para version = 5
UPDATE public.relief_commits
SET version = 5,
    message = 'Jackal R2 Relief · v0005 (Rascunho de teste)'
WHERE id = '479500e7-3f95-4c63-b2a2-eb339bf5c7ce' AND version = 3;

-- 2. Garante unicidade estrita por versão em relief_commits
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'uq_relief_commits_version'
  ) THEN
    ALTER TABLE public.relief_commits
      ADD CONSTRAINT uq_relief_commits_version UNIQUE (version);
  END IF;
END $$;

-- 3. Função e Trigger para blindar relief_state contra downgrade e esvaziamento acidental
CREATE OR REPLACE FUNCTION public.check_relief_state_guard()
RETURNS trigger AS $$
BEGIN
  -- Impede downgrade de versão (a versão só pode subir)
  IF NEW.version < OLD.version THEN
    RAISE EXCEPTION 'Downgrade de relevo proibido: a nova versão (%) não pode ser menor que a versão ativa (%)', NEW.version, OLD.version;
  END IF;

  -- Impede esvaziamento total acidental de chunks se o mapa já tem terreno esculpido
  IF (OLD.chunks IS NOT NULL AND jsonb_array_length(OLD.chunks) >= 5) 
     AND (NEW.chunks IS NULL OR jsonb_array_length(NEW.chunks) = 0) THEN
    RAISE EXCEPTION 'Proteção anti-perda: tentativa de zerar o relevo com % chunks já esculpidos na nuvem', jsonb_array_length(OLD.chunks);
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_relief_state_guard ON public.relief_state;
CREATE TRIGGER trg_relief_state_guard
  BEFORE UPDATE ON public.relief_state
  FOR EACH ROW
  EXECUTE FUNCTION public.check_relief_state_guard();
