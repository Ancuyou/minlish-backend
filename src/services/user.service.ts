// ─────────────────────────────────────────────────────────────────────────────
// User Service — Nhàn phụ trách
// ─────────────────────────────────────────────────────────────────────────────
import { User } from '../models/User';

/**
 * TODO (Nhàn): Lấy thông tin profile của user theo ID
 */
export const getUserById = async (_userId: string): Promise<any> => {
  throw new Error('getUserById not implemented yet — Nhàn implement this!');
};

/**
 * TODO (Nhàn): Cập nhật thông tin profile
 */
export const updateUserProfile = async (
  _userId: string,
  _data: Partial<{ name: string; avatar: string }>
): Promise<any> => {
  throw new Error('updateUserProfile not implemented yet — Nhàn implement this!');
};
