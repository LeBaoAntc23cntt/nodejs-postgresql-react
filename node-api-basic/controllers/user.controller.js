const pool = require('../config/db');

// GET ALL
exports.getAllUsers = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM users ORDER BY id ASC'
        );

        res.status(200).json({
            status: 'success',
            data: result.rows
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// GET BY ID
exports.getUserById = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const result = await pool.query(
            'SELECT * FROM users WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Không tìm thấy user'
            });
        }

        res.status(200).json({
            status: 'success',
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// CREATE
exports.createUser = async (req, res) => {
    try {
        const { name, email } = req.body;

        const result = await pool.query(
            `INSERT INTO users(name,email)
             VALUES($1,$2)
             RETURNING *`,
            [name, email]
        );

        res.status(201).json({
            status: 'success',
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// UPDATE
exports.updateUser = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { name, email } = req.body;

        const result = await pool.query(
            `UPDATE users
             SET name=$1,email=$2
             WHERE id=$3
             RETURNING *`,
            [name, email, id]
        );

        res.status(200).json({
            status: 'success',
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// DELETE
exports.deleteUser = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        await pool.query(
            'DELETE FROM users WHERE id=$1',
            [id]
        );

        res.status(200).json({
            status: 'success',
            message: 'Đã xóa'
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};