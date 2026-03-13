import { MigrationInterface, QueryRunner } from "typeorm";

export class Migraion21754305680206 implements MigrationInterface {
    name = 'Migraion21754305680206'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "auth" ADD "isDeleted" boolean`);
        await queryRunner.query(`ALTER TABLE "degree" ADD "isDeleted" boolean`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "degree" DROP COLUMN "isDeleted"`);
        await queryRunner.query(`ALTER TABLE "auth" DROP COLUMN "isDeleted"`);
    }

}
