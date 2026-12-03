import { NavLink, Outlet } from "react-router";

import Drawer from "@mui/material/Drawer";
import LocalLibraryOutlinedIcon from "@mui/icons-material/LocalLibraryOutlined";
import ListItemButton from "@mui/material/ListItemButton";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import {
  Box,
  Divider,
  List,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

function App() {
  return (
    <Box sx={{ display: "flex", backgroundColor: "background.default" }}>
      <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          width: 240,
          flexShrink: 0,
          backgroundColor: "background.paper",
          "& .MuiDrawer-paper": { width: 240, boxSizing: "border-box" },
        }}
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <LocalLibraryOutlinedIcon
            fontSize="large"
            sx={{
              p: 1,
              backgroundColor: "primary.main",
              color: "background.default",
              borderRadius: 1,
            }}
          />
          <Typography sx={{ fontWeight: "bold" }}>Custom Library</Typography>
        </Box>
        <Divider />
        <Box sx={{ p: 1 }}>
          <List>
            <ListItemButton
              component={NavLink}
              sx={{
                borderRadius: 1,

                "&:hover": { bgcolor: "action.hover" },
                "&.active": { bgcolor: "primary.light", color: "primary.main" },
                "&.active .MuiListItemIcon-root": { color: "primary.main" },
              }}
              to="/bookList"
            >
              <ListItemIcon>
                <MenuBookOutlinedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Zoznam kníh</ListItemText>
            </ListItemButton>
            <ListItemButton
              component={NavLink}
              sx={{
                borderRadius: 1,

                "&:hover": { bgcolor: "action.hover" },
                "&.active": { bgcolor: "primary.light", color: "primary.main" },
                "&.active .MuiListItemIcon-root": { color: "primary.main" },
              }}
              to="/readerList"
            >
              <ListItemIcon>
                <BadgeOutlinedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Zoznam čitateľov</ListItemText>
            </ListItemButton>
            <ListItemButton
              component={NavLink}
              sx={{
                borderRadius: 1,

                "&:hover": { bgcolor: "action.hover" },
                "&.active": { bgcolor: "primary.light", color: "primary.main" },
                "&.active .MuiListItemIcon-root": { color: "primary.main" },
              }}
              to="/borrowList"
            >
              <ListItemIcon>
                <SwapHorizOutlinedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Zoznam vypožičaní</ListItemText>
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
    </Box>
  );
}

export default App;
