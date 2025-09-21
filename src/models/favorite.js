module.exports = (sequelize, DataTypes) => {
    return sequelize.define('Favorite', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        monumentId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'monuments',
                key: 'id'
            }
        }
    }, {
        timestamps: true,
        createdAt: 'created',
        updatedAt: false,
        indexes: [
            {
                unique: true,
                fields: ['userId', 'monumentId']
            }
        ]
    });
};
