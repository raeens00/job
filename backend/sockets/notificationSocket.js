let ioGlobal = null;

export const initNotificationSocket = (io) => {
  ioGlobal = io;
  io.on("connection", (socket) => {
    console.log("🟢 Socket connected:", socket.id);

    socket.on("join", (room) => {
      socket.join(room);
    });

    socket.on("disconnect", () => {
      console.log("🔴 Socket disconnected:", socket.id);
    });
  });
};

// Use this function from controllers to send notification
export const notifyNewJob = (job) => {
  if (!ioGlobal) return;
  // broadcast to all or a specific room like 'candidates'
  ioGlobal.emit("newJob", job);
};
