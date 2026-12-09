import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    category: {
      type: String,
      enum: ["Workshop", "Competition", "Campus Experience"],
      default: "Campus Experience",
    },

    date: {
      type: Date,
      required: true,
    },

    time: {
      type: String,
      default: "10:00 AM",
    },

    venue: {
      type: String,
      default: "College Campus",
    },

    registrationDeadline: {
      type: Date,
    },

    location: {
      type: String,
    },

    seats: {
      type: Number,
      default: 50,
    },

    club: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Club",
    },

    maxParticipants: {
      type: Number,
      default: 50,
    },
  },
  { timestamps: true }
);

const Event = mongoose.model("Event", eventSchema);

export default Event;