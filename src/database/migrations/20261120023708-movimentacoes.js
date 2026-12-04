'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('movimentacao', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      produto_id: {
        type: Sequelize.INTEGER,
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
        allowNull: false,
        references: {
          model: 'produtos',
          key: 'id',
        },
      },
      tipo: {
        type: Sequelize.ENUM('ENTRADA', 'SAIDA', 'AJUSTE'),
        allowNull: false,
      },
      quantidade: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      motivo: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      data: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
    });

    await queryInterface.addConstraint('movimentacao', {
      fields: ['quantidade'],
      type: 'check',
      where: { quantidade: { [Sequelize.Op.gte]: 0 } },
      name: 'movimentacao_quantidade_nao_negativa',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('movimentacao');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_movimentacao_tipo";');
  },
};
