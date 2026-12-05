import {
  Avatar,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Typography,
} from "@mui/material";
import { blue, red } from "@mui/material/colors";

function MessageCard({ ts, id, content, author, is_human }) {
  const timestamp = ts ? new Date(ts).toLocaleString() : "Unknown time";

  const title = (
    <>
      {/* <Avatar label={author ?? "unknown author"} component="span" /> */}
      {author ?? "unknown author"}
      {is_human === false && (
        <Chip color="primary" label="APP" sx={{ mx: 1 }} size="small" />
      )}{" "}
      <Chip label={timestamp ?? ""} size="small" />
    </>
  );

  return (
    <Card variant="outlined" sx={{ width: "100%", m: 0 }}>
      <CardHeader title={title} subheader={`id: ${id}`} sx={{ pb: 0 }} />
      <CardContent>
        <Typography
          sx={{
            border: "solid 1px none",
            backgroundColor: blue[50],
            // borderColor: red[100],
            whiteSpace: "pre-wrap",
            p: 2,
            borderRadius: "0.5rem",
          }}
          component="p"
        >
          {String(content ?? "")}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default MessageCard;
