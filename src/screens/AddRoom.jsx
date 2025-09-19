import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addRoom,
  updateRoom,
  clearRoomState,
  fetchRooms,
} from "../redux/slices/roomSlice";
import { toast, ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddRoom = () => {
  const [formData, setFormData] = useState({
    roomNo: "",
    floor: "",
    type: "",
    baseRent: "",
  });

  const [editingRoomId, setEditingRoomId] = useState(null);

  const dispatch = useDispatch();
  const { loading, error, success, rooms } = useSelector(
    (state) => state.rooms
  );

  // Fetch rooms on mount
  useEffect(() => {
    dispatch(fetchRooms());
  }, [dispatch]);

  // Toast notifications
  useEffect(() => {
    if (success) {
      toast.success(
        editingRoomId
          ? "✅ Room updated successfully!"
          : "✅ Room added successfully!",
        { transition: Bounce }
      );
      dispatch(clearRoomState());
      setFormData({ roomNo: "", floor: "", type: "", baseRent: "" });
      setEditingRoomId(null);
    }
    if (error) {
      toast.error(`❌ ${error}`, { transition: Bounce });
      dispatch(clearRoomState());
    }
  }, [success, error, dispatch, editingRoomId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingRoomId) {
      dispatch(updateRoom({ id: editingRoomId, updatedData: formData }));
    } else {
      dispatch(addRoom(formData));
    }
  };

  const handleEditClick = (room) => {
    setFormData({
      roomNo: room.roomNo,
      floor: room.floor,
      type: room.type,
      baseRent: room.baseRent,
    });
    setEditingRoomId(room.id);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Room Management
      </h1>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Add / Update Room Form */}
        <div className="md:w-5/12 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 text-center">
            {editingRoomId ? "Update Room" : "Add New Room"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Room No
              </label>
              <input
                type="text"
                name="roomNo"
                value={formData.roomNo}
                onChange={handleChange}
                placeholder="Enter Room No"
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Floor
              </label>
              <input
                type="number"
                name="floor"
                value={formData.floor}
                onChange={handleChange}
                placeholder="Enter Floor Number"
                min="0"
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Room Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="">-- Select Room Type --</option>
                <option value="single">1 Sharing</option>
                <option value="double">2 Sharing</option>
                <option value="triple">3 Sharing</option>
                <option value="quadra">4 Sharing</option>
              </select>
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Base Rent
              </label>
              <input
                type="number"
                name="baseRent"
                value={formData.baseRent}
                onChange={handleChange}
                placeholder="Enter Base Rent"
                min="0"
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mx-auto animate-spin"></div>
              ) : editingRoomId ? (
                "Update Room"
              ) : (
                "Add Room"
              )}
            </button>
          </form>
        </div>

        {/* Rooms Table */}
        <div className="md:w-7/12 bg-white rounded-xl shadow-md p-6 overflow-x-auto">
          <h2 className="text-xl font-semibold mb-4 text-center">
            Available Rooms
          </h2>
          {loading && <div className="text-center py-6">Loading...</div>}
          {rooms?.length > 0 ? (
            <table className="min-w-full text-sm border-collapse">
              <thead className="bg-indigo-600 text-white sticky top-0 z-10">
                <tr>
                  {[
                    "Room No",
                    "Floor",
                    "Type",
                    "Base Rent",
                    "Status",
                    "Actions",
                  ].map((head) => (
                    <th
                      key={head}
                      className="px-4 py-2 text-left font-semibold whitespace-nowrap"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr
                    key={room.id}
                    className="border-b last:border-none hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-2">{room.roomNo}</td>
                    <td className="px-4 py-2">{room.floor}</td>
                    <td className="px-4 py-2 capitalize">{room.type}</td>
                    <td className="px-4 py-2">₹{room.baseRent}</td>
                    <td className="px-4 py-2">
                      {room.isOccupied ? (
                        <span className="px-2 py-1 bg-red-500 text-white rounded-full text-xs font-medium">
                          Occupied
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-green-500 text-white rounded-full text-xs font-medium">
                          Available
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleEditClick(room)}
                        className="px-2 py-1 bg-yellow-500 text-white rounded-md text-sm hover:bg-yellow-600 transition"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center text-gray-500 italic py-6">
              No rooms available yet.
            </p>
          )}
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AddRoom;
