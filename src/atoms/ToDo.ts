import axios from "axios";
import { atomWithRefresh } from "jotai/utils";

export let api = "https://68500eabe7c42cfd179731c9.mockapi.io/users/users";

export const AtomData = atomWithRefresh(async () => {
  try {
    const { data } = await axios.get(api);
    return data;
  } catch (error) {
    console.log(error);
  }
});
