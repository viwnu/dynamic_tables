import { MigrationInterface, QueryRunner } from "typeorm";

export class Refresh1768992396417 implements MigrationInterface {
    name = 'Refresh1768992396417'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "journal_string_values" DROP CONSTRAINT "FK_50dfc723d7c90cb4eddaa9accb4"`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" DROP CONSTRAINT "FK_b750269c7440aacdf0653c740c1"`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" DROP CONSTRAINT "FK_0e269bc2445a24eec4a1111bb70"`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" DROP CONSTRAINT "FK_c3069d4af6017aa122daa6e70f5"`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" DROP CONSTRAINT "FK_97e1ff09330eb4bc822d8e7baf0"`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" DROP CONSTRAINT "FK_0056fe9d93b188b2f9af5259dda"`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" DROP CONSTRAINT "FK_e272575d9007efc4f47ea5d02d5"`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" DROP CONSTRAINT "FK_c75cb5f6ea4c9d0ff5b978bd6bd"`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" DROP CONSTRAINT "FK_907778c4d0f1db03363aa97ce99"`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" DROP CONSTRAINT "FK_5a42cd471dc0510a677274fb6ad"`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" DROP CONSTRAINT "FK_7377b804d52401cf859b14b5d50"`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" DROP CONSTRAINT "FK_215a9014cf3bbf3326c7a828465"`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" ADD "deletedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" ADD "deletedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" ADD "deletedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" ADD "deletedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" ADD "deletedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" ADD "deletedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" ADD CONSTRAINT "FK_50dfc723d7c90cb4eddaa9accb4" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" ADD CONSTRAINT "FK_b750269c7440aacdf0653c740c1" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" ADD CONSTRAINT "FK_0e269bc2445a24eec4a1111bb70" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" ADD CONSTRAINT "FK_c3069d4af6017aa122daa6e70f5" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" ADD CONSTRAINT "FK_97e1ff09330eb4bc822d8e7baf0" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" ADD CONSTRAINT "FK_0056fe9d93b188b2f9af5259dda" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" ADD CONSTRAINT "FK_e272575d9007efc4f47ea5d02d5" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" ADD CONSTRAINT "FK_c75cb5f6ea4c9d0ff5b978bd6bd" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" ADD CONSTRAINT "FK_907778c4d0f1db03363aa97ce99" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" ADD CONSTRAINT "FK_5a42cd471dc0510a677274fb6ad" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" ADD CONSTRAINT "FK_7377b804d52401cf859b14b5d50" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" ADD CONSTRAINT "FK_215a9014cf3bbf3326c7a828465" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" DROP CONSTRAINT "FK_215a9014cf3bbf3326c7a828465"`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" DROP CONSTRAINT "FK_7377b804d52401cf859b14b5d50"`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" DROP CONSTRAINT "FK_5a42cd471dc0510a677274fb6ad"`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" DROP CONSTRAINT "FK_907778c4d0f1db03363aa97ce99"`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" DROP CONSTRAINT "FK_c75cb5f6ea4c9d0ff5b978bd6bd"`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" DROP CONSTRAINT "FK_e272575d9007efc4f47ea5d02d5"`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" DROP CONSTRAINT "FK_0056fe9d93b188b2f9af5259dda"`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" DROP CONSTRAINT "FK_97e1ff09330eb4bc822d8e7baf0"`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" DROP CONSTRAINT "FK_c3069d4af6017aa122daa6e70f5"`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" DROP CONSTRAINT "FK_0e269bc2445a24eec4a1111bb70"`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" DROP CONSTRAINT "FK_b750269c7440aacdf0653c740c1"`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" DROP CONSTRAINT "FK_50dfc723d7c90cb4eddaa9accb4"`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" ADD CONSTRAINT "FK_215a9014cf3bbf3326c7a828465" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" ADD CONSTRAINT "FK_7377b804d52401cf859b14b5d50" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" ADD CONSTRAINT "FK_5a42cd471dc0510a677274fb6ad" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" ADD CONSTRAINT "FK_907778c4d0f1db03363aa97ce99" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" ADD CONSTRAINT "FK_c75cb5f6ea4c9d0ff5b978bd6bd" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" ADD CONSTRAINT "FK_e272575d9007efc4f47ea5d02d5" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" ADD CONSTRAINT "FK_0056fe9d93b188b2f9af5259dda" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" ADD CONSTRAINT "FK_97e1ff09330eb4bc822d8e7baf0" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" ADD CONSTRAINT "FK_c3069d4af6017aa122daa6e70f5" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" ADD CONSTRAINT "FK_0e269bc2445a24eec4a1111bb70" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" ADD CONSTRAINT "FK_b750269c7440aacdf0653c740c1" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" ADD CONSTRAINT "FK_50dfc723d7c90cb4eddaa9accb4" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
