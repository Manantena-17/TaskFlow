const sequelize = require('../config/db');
const User = require('./User');
const Project = require('./Project');
const Task = require('./Task');

// ==========================================
// DEFINITION DES RELATIONS (Règles métier)
// ==========================================

// 1. Un Projet a UN seul Propriétaire (Créateur)
User.hasMany(Project, { foreignKey: 'ownerId', as: 'ownedProjects' });
Project.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

// 2. Un Projet peut avoir PLUSIEURS Collaborateurs (Relation Many-to-Many via table de liaison)
Project.belongsToMany(User, { theological: true, through: 'ProjectCollaborators', as: 'collaborators', foreignKey: 'projectId' });
User.belongsToMany(Project, { through: 'ProjectCollaborators', as: 'collaboratingProjects', foreignKey: 'userId' });

// 3. Un Projet possède PLUSIEURS Tâches
Project.hasMany(Task, { foreignKey: 'projectId', onDelete: 'CASCADE' });
Task.belongsTo(Project, { foreignKey: 'projectId' });

// 4. Une Tâche peut être assignée à UN seul Utilisateur
User.hasMany(Task, { foreignKey: 'assignedToId' });
Task.belongsTo(User, { foreignKey: 'assignedToId', as: 'assignedUser' });

module.exports = {
    sequelize,
    User,
    Project,
    Task
};