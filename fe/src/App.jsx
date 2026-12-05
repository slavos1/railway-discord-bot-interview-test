import { useEffect, useState } from "react";
import localforage from "localforage";
import { useUpdates } from "./ws";
import MessageCard from "./MessageCard";
import { Box, Button, List, ListItem, Typography } from "@mui/material";

const MESSAGES_KEY = "messages";
const MAX_MESSAGES = 99;

function App({ maxMessages = MAX_MESSAGES }) {
  const { data, error } = useUpdates();
  const [messages, setMessages] = useState([]);
  const [storageLoaded, setStorageLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    localforage.getItem(MESSAGES_KEY).then((stored) => {
      if (!active) return;
      setMessages(Array.isArray(stored) ? stored.slice(-maxMessages) : []);
      setStorageLoaded(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!storageLoaded || data == null) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMessages((current) => [...current, data].slice(-maxMessages));
  }, [data, storageLoaded]);

  useEffect(() => {
    if (storageLoaded) localforage.setItem(MESSAGES_KEY, messages);
  }, [messages, storageLoaded]);

  if (error) return <p>Connection error</p>;

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h1">Recent messages</Typography>
      <Typography variant="caption">
        Showing last {messages.length} messages, most recent first (up to{" "}
        {maxMessages} messages).
      </Typography>

      <Button
        variant="contained"
        color="error"
        onClick={() => {
          setMessages([]);
        }}
      >
        Nuke
      </Button>

      {messages.length ? (
        <List sx={{ p: 0, m: 0 }}>
          {messages
            .map((message) => {
              let args = { content: message };
              if (typeof message === "string") {
                try {
                  args = JSON.parse(message);
                } catch {}
              }
              return args;
            })
            .toSorted((a, b) => {
              const res = b.id - a.id;
              // console.log({ a, b, res });
              return res;
            })
            .map((message, idx) => (
              <ListItem key={idx} disableGutters sx={{ p: 0, my: 1 }}>
                <MessageCard {...message} />
              </ListItem>
            ))}
        </List>
      ) : (
        <p>No messages yet</p>
      )}
    </Box>
  );
}

export default App;
