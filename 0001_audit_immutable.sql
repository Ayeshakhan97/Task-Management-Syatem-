-- Audit events are append-only (spec sections 3.2, 9, 9.2).
CREATE OR REPLACE FUNCTION audit_events_block_change() RETURNS trigger AS $$
BEGIN
  RAISE EXCEPTION 'audit_events is append-only';
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER audit_events_no_update_delete
  BEFORE UPDATE OR DELETE ON audit_events
  FOR EACH ROW EXECUTE FUNCTION audit_events_block_change();
--> statement-breakpoint
CREATE TRIGGER audit_events_no_truncate
  BEFORE TRUNCATE ON audit_events
  FOR EACH STATEMENT EXECUTE FUNCTION audit_events_block_change();
--> statement-breakpoint
-- A task has an explicit group scope or a lead institution, never an ambiguous blank (spec 10.2).
ALTER TABLE tasks ADD CONSTRAINT tasks_scope_institution_ck
  CHECK ((scope = 'GROUP' AND institution_id IS NULL) OR (scope <> 'GROUP' AND institution_id IS NOT NULL));
--> statement-breakpoint
ALTER TABLE grants ADD CONSTRAINT grants_scope_institution_ck
  CHECK ((scope = 'GROUP' AND institution_id IS NULL) OR (scope = 'INSTITUTION' AND institution_id IS NOT NULL));
--> statement-breakpoint
ALTER TABLE tasks ADD CONSTRAINT tasks_progress_ck CHECK (progress BETWEEN 0 AND 100);
