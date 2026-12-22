
const Member = require('../model/memberModel');

exports.getAllMembers = async (req, res) => {
    const allMembers = await Member.find()
    res.status(200).json(allMembers);

}

exports.createMember = async (req, res) => {
    formData = {
        address: req.body.address,
        email: req.body.email,
        name: req.body.name,
        phone: req.body.phone
    }
    const newMember = new Member(formData);
    await newMember.save()
    res.status(201).json({ message: 'Member created successfully' });
}



exports.deleteMember = async (req, res) => {
    const memberId = req.params.id;
    await Member.findByIdAndDelete(memberId);
    res.status(200).json({ message: 'Member deleted successfully' });
}