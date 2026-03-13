import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration101754458502084 implements MigrationInterface {
    name = 'Migration101754458502084'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "user_application" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "status" "public"."user_application_status_enum" NOT NULL DEFAULT 'pending', "submittedAt" TIMESTAMP, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "metric" double precision, "FSC" double precision, "meritScore" integer, "imageFile" text array, "userId" uuid, "degreeId" uuid, CONSTRAINT "REL_3e13a1aaef90a17f6ef7785eec" UNIQUE ("userId"), CONSTRAINT "PK_f269ff7ea984418624ebadcd4f4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "user_application" ADD CONSTRAINT "FK_3e13a1aaef90a17f6ef7785eec3" FOREIGN KEY ("userId") REFERENCES "auth"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_application" ADD CONSTRAINT "FK_11e3f8b8132154f11080a146405" FOREIGN KEY ("degreeId") REFERENCES "degree"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_application" DROP CONSTRAINT "FK_11e3f8b8132154f11080a146405"`);
        await queryRunner.query(`ALTER TABLE "user_application" DROP CONSTRAINT "FK_3e13a1aaef90a17f6ef7785eec3"`);
        await queryRunner.query(`DROP TABLE "user_application"`);
    }

}
