import { MigrationInterface, QueryRunner } from "typeorm";

export class Journal1761736333389 implements MigrationInterface {
    name = 'Journal1761736333389'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "journal_fields" ("id" SERIAL NOT NULL, "fieldName" text NOT NULL, "fieldType" text NOT NULL, "isRequired" boolean NOT NULL DEFAULT false, "description" text, "journal_type_id" integer, CONSTRAINT "PK_51d78ed6a278a1d026ebb7a2f28" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "journal_types" ("id" SERIAL NOT NULL, "name" text NOT NULL, "description" text, "deletedAt" TIMESTAMP, CONSTRAINT "PK_de18e707d7d72f6492b10c50604" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "journal_entries" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "journal_type_id" integer, CONSTRAINT "PK_a70368e64230434457c8d007ab3" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "journal_boolean_values" ("journalEntryId" integer NOT NULL, "journalFieldId" integer NOT NULL, "value" boolean NOT NULL, CONSTRAINT "PK_de02f65c0ecea0450bface4cda4" PRIMARY KEY ("journalEntryId", "journalFieldId"))`);
        await queryRunner.query(`CREATE TABLE "journal_date_values" ("journalEntryId" integer NOT NULL, "journalFieldId" integer NOT NULL, "value" date NOT NULL, CONSTRAINT "PK_6f7a647385b0f121195f553574d" PRIMARY KEY ("journalEntryId", "journalFieldId"))`);
        await queryRunner.query(`CREATE TABLE "journal_enum_values" ("journalTypeId" integer NOT NULL, "journalFieldId" integer NOT NULL, "value" text NOT NULL, CONSTRAINT "PK_754e32b8273a6507ed9b240c591" PRIMARY KEY ("journalTypeId", "journalFieldId"))`);
        await queryRunner.query(`CREATE TABLE "journal_long_string_values" ("journalEntryId" integer NOT NULL, "journalFieldId" integer NOT NULL, "value" text NOT NULL, CONSTRAINT "PK_6f39d36540be6e336c01c05a7ed" PRIMARY KEY ("journalEntryId", "journalFieldId"))`);
        await queryRunner.query(`CREATE TABLE "journal_number_values" ("journalEntryId" integer NOT NULL, "journalFieldId" integer NOT NULL, "value" numeric NOT NULL, CONSTRAINT "PK_7f42304318022e270471bd05b9b" PRIMARY KEY ("journalEntryId", "journalFieldId"))`);
        await queryRunner.query(`CREATE TABLE "journal_string_values" ("journalEntryId" integer NOT NULL, "journalFieldId" integer NOT NULL, "value" text NOT NULL, CONSTRAINT "PK_501233feb53ccaf520139f4b9af" PRIMARY KEY ("journalEntryId", "journalFieldId"))`);
        await queryRunner.query(`CREATE TABLE "journal_timestamp_values" ("journalEntryId" integer NOT NULL, "journalFieldId" integer NOT NULL, "value" TIMESTAMP NOT NULL, CONSTRAINT "PK_94c940706215a037ef1c2d3c68a" PRIMARY KEY ("journalEntryId", "journalFieldId"))`);
        await queryRunner.query(`ALTER TABLE "journal_fields" ADD CONSTRAINT "FK_5690b9d443ad78b59f2e426233e" FOREIGN KEY ("journal_type_id") REFERENCES "journal_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_entries" ADD CONSTRAINT "FK_011f1bc628dad0303935081dd19" FOREIGN KEY ("journal_type_id") REFERENCES "journal_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" ADD CONSTRAINT "FK_97e1ff09330eb4bc822d8e7baf0" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" ADD CONSTRAINT "FK_0056fe9d93b188b2f9af5259dda" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" ADD CONSTRAINT "FK_e272575d9007efc4f47ea5d02d5" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" ADD CONSTRAINT "FK_c75cb5f6ea4c9d0ff5b978bd6bd" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_enum_values" ADD CONSTRAINT "FK_bbbc7d13b4d33d189ce28816a13" FOREIGN KEY ("journalTypeId") REFERENCES "journal_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_enum_values" ADD CONSTRAINT "FK_a40cb8fa3e165515e9955e13ec5" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" ADD CONSTRAINT "FK_7377b804d52401cf859b14b5d50" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" ADD CONSTRAINT "FK_215a9014cf3bbf3326c7a828465" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" ADD CONSTRAINT "FK_0e269bc2445a24eec4a1111bb70" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" ADD CONSTRAINT "FK_c3069d4af6017aa122daa6e70f5" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" ADD CONSTRAINT "FK_50dfc723d7c90cb4eddaa9accb4" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" ADD CONSTRAINT "FK_b750269c7440aacdf0653c740c1" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" ADD CONSTRAINT "FK_907778c4d0f1db03363aa97ce99" FOREIGN KEY ("journalEntryId") REFERENCES "journal_entries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" ADD CONSTRAINT "FK_5a42cd471dc0510a677274fb6ad" FOREIGN KEY ("journalFieldId") REFERENCES "journal_fields"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" DROP CONSTRAINT "FK_5a42cd471dc0510a677274fb6ad"`);
        await queryRunner.query(`ALTER TABLE "journal_timestamp_values" DROP CONSTRAINT "FK_907778c4d0f1db03363aa97ce99"`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" DROP CONSTRAINT "FK_b750269c7440aacdf0653c740c1"`);
        await queryRunner.query(`ALTER TABLE "journal_string_values" DROP CONSTRAINT "FK_50dfc723d7c90cb4eddaa9accb4"`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" DROP CONSTRAINT "FK_c3069d4af6017aa122daa6e70f5"`);
        await queryRunner.query(`ALTER TABLE "journal_number_values" DROP CONSTRAINT "FK_0e269bc2445a24eec4a1111bb70"`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" DROP CONSTRAINT "FK_215a9014cf3bbf3326c7a828465"`);
        await queryRunner.query(`ALTER TABLE "journal_long_string_values" DROP CONSTRAINT "FK_7377b804d52401cf859b14b5d50"`);
        await queryRunner.query(`ALTER TABLE "journal_enum_values" DROP CONSTRAINT "FK_a40cb8fa3e165515e9955e13ec5"`);
        await queryRunner.query(`ALTER TABLE "journal_enum_values" DROP CONSTRAINT "FK_bbbc7d13b4d33d189ce28816a13"`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" DROP CONSTRAINT "FK_c75cb5f6ea4c9d0ff5b978bd6bd"`);
        await queryRunner.query(`ALTER TABLE "journal_date_values" DROP CONSTRAINT "FK_e272575d9007efc4f47ea5d02d5"`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" DROP CONSTRAINT "FK_0056fe9d93b188b2f9af5259dda"`);
        await queryRunner.query(`ALTER TABLE "journal_boolean_values" DROP CONSTRAINT "FK_97e1ff09330eb4bc822d8e7baf0"`);
        await queryRunner.query(`ALTER TABLE "journal_entries" DROP CONSTRAINT "FK_011f1bc628dad0303935081dd19"`);
        await queryRunner.query(`ALTER TABLE "journal_fields" DROP CONSTRAINT "FK_5690b9d443ad78b59f2e426233e"`);
        await queryRunner.query(`DROP TABLE "journal_timestamp_values"`);
        await queryRunner.query(`DROP TABLE "journal_string_values"`);
        await queryRunner.query(`DROP TABLE "journal_number_values"`);
        await queryRunner.query(`DROP TABLE "journal_long_string_values"`);
        await queryRunner.query(`DROP TABLE "journal_enum_values"`);
        await queryRunner.query(`DROP TABLE "journal_date_values"`);
        await queryRunner.query(`DROP TABLE "journal_boolean_values"`);
        await queryRunner.query(`DROP TABLE "journal_entries"`);
        await queryRunner.query(`DROP TABLE "journal_types"`);
        await queryRunner.query(`DROP TABLE "journal_fields"`);
    }

}
