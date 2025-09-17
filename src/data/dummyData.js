export const dummyData = {
  all: [
    {
      id: 1,
      type: "person",
      name: "Caroline Dribsson",
      status: "Unactivated",
      avatar: "https://i.pravatar.cc/40?img=1",
      badge: "red",
      url: "https://example.com/caroline",
    },
    {
      id: 2,
      type: "person",
      name: "Adam Cadribean",
      status: "Active 1w ago",
      avatar: "https://i.pravatar.cc/40?img=2",
      badge: "yellow",
      url: "https://example.com/adam",
    },
    {
      id: 3,
      type: "file",
      name: "final_dribbble_presentation.jpg",
      status: "in Presentations • Edited 1w ago",
      icon: "📄",
      url: "https://example.com/file1",
    },
    {
      id: 4,
      type: "person",
      name: "Margareth Cendribgssen",
      status: "Active 1y ago",
      avatar: "https://i.pravatar.cc/40?img=3",
      badge: "yellow",
      url: "https://example.com/margareth",
    },
    {
      id: 5,
      type: "file",
      name: "dribbble_animation.avi",
      status: "in Videos • Added 1y ago",
      icon: "🎬",
      url: "https://example.com/video",
    },

    ...Array.from({ length: 80 }, (_, i) => {
      const id = i + 6;
      const isPerson = id % 2 === 0;
      const isFile = id % 3 === 0;
      if (isPerson) {
        return {
          id,
          type: "person",
          name: `Person User ${id}`,
          status: id % 4 === 0 ? "Unactivated" : `Active ${id % 12}d ago`,
          avatar: `https://i.pravatar.cc/40?img=${(id % 70) + 1}`,
          badge: id % 2 === 0 ? "green" : "yellow",
          url: `https://example.com/person/${id}`,
        };
      }
      if (isFile) {
        return {
          id,
          type: "file",
          name: `document_${id}.pdf`,
          status: `in Docs • Edited ${id % 7}d ago`,
          icon: "📄",
          url: `https://example.com/file/${id}`,
        };
      }
      return {
        id,
        type: "file",
        name: `video_clip_${id}.mp4`,
        status: `in Videos • Added ${id % 10}d ago`,
        icon: "🎬",
        url: `https://example.com/video/${id}`,
      };
    }),
  ],
  chats: [
    {
      id: 101,
      type: "chat",
      name: "Design Team",
      status: "5 unread messages",
      icon: "💬",
      url: "https://example.com/chat/design",
    },
    {
      id: 102,
      type: "chat",
      name: "Project Alpha",
      status: "Last message 2h ago",
      icon: "💬",
      url: "https://example.com/chat/alpha",
    },
    ...Array.from({ length: 15 }, (_, i) => {
      const id = i + 103;
      return {
        id,
        type: "chat",
        name: `Chat Room ${id}`,
        status:
          id % 2 === 0
            ? `${id % 8} unread messages`
            : `Last message ${id % 5}h ago`,
        icon: "💬",
        url: `https://example.com/chat/${id}`,
      };
    }),
  ],
};
