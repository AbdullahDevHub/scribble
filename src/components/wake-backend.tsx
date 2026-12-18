import axios from "axios";

export default async function WakeBackend() {
  await axios.get(process.env.BACKEND_URL!);
  return null;
}
