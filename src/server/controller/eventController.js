import events from '../data/events.json' assert { type: "json" }

export const getAllEvents =  (req,res) => {
    res.json(events);
}

export const getEventById = (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  res.json(event);
};

