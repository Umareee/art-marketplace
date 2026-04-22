import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserRole = "buyer" | "artist";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  artistId?: string; // if role is artist
}

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
}

// Mock users for demo
const MOCK_USERS: Record<string, User> = {
  "artist@arteva.com": {
    id: "demo-artist",
    name: "Elena Vasquez",
    email: "artist@arteva.com",
    role: "artist",
    avatar: "/avatars/artist-1.png",
    artistId: "artist-1",
  },
  "buyer@arteva.com": {
    id: "demo-buyer",
    name: "James Alderton",
    email: "buyer@arteva.com",
    role: "buyer",
  },
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,

      login: async (email, _password, role) => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 800)); // simulate network
        const found = Object.values(MOCK_USERS).find(
          (u) => u.email === email && u.role === role
        );
        if (found) {
          set({ user: found, isLoading: false });
        } else {
          // Create generic user for any credentials
          set({
            user: {
              id: `user-${Date.now()}`,
              name: email.split("@")[0].replace(/[^a-zA-Z]/g, " ").trim() || "Art Lover",
              email,
              role,
              avatar: role === "artist" ? "/avatars/artist-1.png" : undefined,
              artistId: role === "artist" ? "artist-1" : undefined,
            },
            isLoading: false,
          });
        }
      },

      signup: async (name, email, _password, role) => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 1000));
        set({
          user: {
            id: `user-${Date.now()}`,
            name,
            email,
            role,
            avatar: role === "artist" ? "/avatars/artist-1.png" : undefined,
            artistId: role === "artist" ? "artist-1" : undefined,
          },
          isLoading: false,
        });
      },

      logout: () => set({ user: null }),
    }),
    {
      name: "arteva-auth",
      partialize: (state) => ({ user: state.user }),
    }
  )
);
