export function getTaskTemplates(channelName) {
  return [
    { icon: "📨", label: `Send ${channelName} Message`, prompt: `Send a ${channelName} message to [contact] saying: "` },
    { icon: "📋", label: "Summarize Chat", prompt: `Summarize my last 20 ${channelName} messages and highlight action items` },
    { icon: "⏰", label: "Set Reminder", prompt: `Set a reminder via ${channelName} to notify me at [time] about: ` },
    { icon: "🔍", label: "Search Messages", prompt: `Search my ${channelName} messages for anything related to: ` },
    { icon: "📊", label: "Daily Digest", prompt: `Create a daily digest of all my unread ${channelName} messages grouped by contact` },
    { icon: "🤖", label: "Auto-Reply", prompt: `Set up an auto-reply on ${channelName} for when I'm busy that says: "` },
    { icon: "📎", label: "Forward Content", prompt: `Forward my most recent ${channelName} media/files from [contact] to [other contact]` },
    { icon: "🧹", label: "Clean Up", prompt: `Archive all ${channelName} conversations older than 30 days that have no unread messages` },
  ];
}
