const admin = async (req, res, next) => {
    if(req.user && req.user.role === 'admin') {
        next()
    } else {
        res.status(403).json({messgae: 'Access denied, Admin only'})
    }
}

module.exports = {admin}