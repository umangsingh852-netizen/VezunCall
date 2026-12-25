const meetiingSchema = new Schema(
    {
        user_id: {type: String},
        meetingCode: {type: String, required: true},
        date: {type: Date, default: Date.now, required: true}
    }
)

const Meeting = mmongoose.model("Meeting", meetingSchema);

export { Meeting };