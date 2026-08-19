import { supabase } from "../lib/supabaseClient";

const API_URL = "http://localhost:8000/api/v1/items";

const getAuthHeaders = async () => {
  const {
    data: { session },
  } = await supabase.auth.getSession();

//   console.log("SUPABASE SESSION:", session);
//   console.log(
//     "ACCESS TOKEN EXISTS:",
//     !!session?.access_token
//   );

  if (!session) {
    throw new Error("User is not authenticated");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session.access_token}`,
  };
};

export const getItems = async () => {
  const headers = await getAuthHeaders();

  const response = await fetch(API_URL, {
    method: "GET",
    headers,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }

  return response.json();
};

export const createItem = async (item: unknown) => {
  const headers = await getAuthHeaders();

  const response = await fetch(API_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(item),
  });

  if (!response.ok) {
    throw new Error("Failed to create item");
  }

  return response.json();
};

export const updateItem = async (
  itemId: string,
  item: unknown
) => {
  const headers = await getAuthHeaders();

  const response = await fetch(`${API_URL}/${itemId}`, {
    method: "PUT",
    headers,
    body: JSON.stringify(item),
  });

  if (!response.ok) {
    throw new Error("Failed to update item");
  }

  return response.json();
};

export const deleteItem = async (itemId: string) => {
  const headers = await getAuthHeaders();

  const response = await fetch(`${API_URL}/${itemId}`, {
    method: "DELETE",
    headers,
  });

  if (!response.ok) {
    throw new Error("Failed to delete item");
  }

  return true;
};