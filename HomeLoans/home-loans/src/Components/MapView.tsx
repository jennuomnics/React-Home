import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../store";

import { addLatLng, getLocationDetails } from "../Slices/mapStore";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Button from "./Button";

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 700,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

interface Props {
  openMap: boolean;
  setOpenMap: (e: boolean) => void;
  handleOpenMap: () => void;
  handleCloseMap: () => void;
  handleOpenOld: () => void;
}

const MapView = ({
  openMap,
  setOpenMap,
  handleOpenMap,
  handleCloseMap,
  handleOpenOld,
}: Props) => {
  const { lat = 0, lng = 0 } = useSelector((state: RootState) => state.maps);

  // Tuple for center and marker position
  const position: [number, number] = [lat, lng];

  return (
    <Modal
      open={openMap}
      onClose={handleCloseMap}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <IconButton
          aria-label="close"
          onClick={() => {
            handleCloseMap();
            handleOpenOld();
          }}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>

        <Typography id="modal-modal-title" variant="h6" component="h2">
          Select Location
        </Typography>

        <div style={{ height: "500px", width: "100%", marginTop: "16px" }}>
          <MapContainer
            center={position}
            zoom={8}
            scrollWheelZoom={true}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position}>
              <Popup>
                A pretty CSS3 popup. <br /> Easily customizable.
              </Popup>
            </Marker>
            <DetectClick />
          </MapContainer>
        </div>

        <Button
          onClick={() => {
            handleCloseMap();
            handleOpenOld();
          }}
          className="mt-3"
          label="Save"
        />
      </Box>
    </Modal>
  );
};

export default MapView;

// @ts-ignore
function DetectClick(): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();

  useMapEvents({
    click: (e) => {
      dispatch(addLatLng(e.latlng));
      dispatch(getLocationDetails(e.latlng));
    },
  });

  return <></>;
}
