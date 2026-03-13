import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration41754309831730 implements MigrationInterface {
    name = 'Migration41754309831730'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "auth" ADD "test" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "auth" DROP COLUMN "test"`);
    }

}
