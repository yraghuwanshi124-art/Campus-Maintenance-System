const mongoose = require("mongoose");

const chatHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      default: "New Chat",
      trim: true,
    },

    messages: [
      {
        role: {
          type: String,
          enum: ["user", "model"],
          required: true,
        },

        text: {
          type: String,
          required: true,
          trim: true,
        },

        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

chatHistorySchema.index({ user: 1, updatedAt: -1 });

module.exports =
  mongoose.models.ChatHistory ||
  mongoose.model("ChatHistory", chatHistorySchema);