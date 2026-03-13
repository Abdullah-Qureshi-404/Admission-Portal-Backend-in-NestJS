import { MigrationInterface, QueryRunner } from "typeorm";

export class Migraion31754306518804 implements MigrationInterface {
    name = 'Migraion31754306518804'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "auth" DROP COLUMN "isDeleted"`);
        await queryRunner.query(`ALTER TABLE "degree" DROP COLUMN "isDeleted"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "degree" ADD "isDeleted" boolean`);
        await queryRunner.query(`ALTER TABLE "auth" ADD "isDeleted" boolean`);
    }

}
