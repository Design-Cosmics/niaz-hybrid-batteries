"use client";
import { useState } from "react";
import Icon from "./Icon";

const SRC = "https://maps.google.com/maps?q=1c%2014th%20Commercial%20Street%2C%20D.H.A%20Phase%20II%20Extension%2C%20Karachi%2C%2075500%2C%20Pakistan&z=15&output=embed";

/** Google is contacted only after the visitor asks for the map. */
export default function WorkshopMap() {
  const [on, setOn] = useState(false);
  return (
    <div className="map">{on
      ? <iframe src={SRC} title="Map of the Karachi workshop" referrerPolicy="no-referrer-when-downgrade" />
      : <button type="button" className="map__btn" onClick={() => setOn(true)}><Icon name="pin" />Show the workshop on Google Maps</button>}</div>
  );
}
