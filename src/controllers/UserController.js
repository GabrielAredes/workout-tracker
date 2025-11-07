

class UserController {
    static async getUsers(req, res) {
        try {
            const usersList = await database.User.findAll();
            res.status(200).json(usersList);
        } catch (err) {

        }
    }
}

module.exports = UserController;