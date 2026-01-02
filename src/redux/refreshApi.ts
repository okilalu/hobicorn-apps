import { uri } from "@/utils/uri";
import axios from "axios";

const refreshApi = axios.create({
  baseURL: uri,
});

export default refreshApi;
