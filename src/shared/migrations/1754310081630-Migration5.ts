import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration51754310081630 implements MigrationInterface {
    name = 'Migration51754310081630'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "auth" DROP COLUMN "test"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "auth" ADD "test" character varying`);
    }

}
