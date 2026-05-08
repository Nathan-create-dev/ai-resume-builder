const { spawnSync } = require('child_process');

function query(sql) {
    try {
        const result = spawnSync('team-db', [sql], { encoding: 'utf-8' });
        if (result.error) {
            throw result.error;
        }
        if (result.status !== 0) {
            throw new Error(result.stderr);
        }
        return JSON.parse(result.stdout);
    } catch (error) {
        console.error('Database error:', error.message);
        throw error;
    }
}

module.exports = { query };
