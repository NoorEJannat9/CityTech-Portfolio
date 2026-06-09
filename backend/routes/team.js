const router = require('express').Router();
const TeamMember = require('../models/TeamMember');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const team = await TeamMember.find({ active: true }).sort({ order: 1 });
    res.json(team);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const member = new TeamMember(req.body);
    await member.save();
    res.status(201).json(member);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const member = await TeamMember.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(member);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await TeamMember.findByIdAndDelete(req.params.id);
    res.json({ message: 'Team member deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
