import React from "react";
import { Link as RouterLink } from "react-router-dom";

export default function LinksTable({ links = [], loading = false, onDelete }) {
  const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

  // Function to open a link by code
  const handleOpen = async (code) => {
   
       window.location.href = `${BASE_URL}/${code}`;
    
  };

  // Loading state
  if (loading) return <div className="p-4">Loading...</div>;

  // No links
  if (links.length === 0) return <div className="p-4">No links yet</div>;

  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="min-w-full">
        <thead className="text-left bg-gray-100">
          <tr>
            <th className="p-2">Code</th>
            <th className="p-2">Target</th>
            <th className="p-2">Clicks</th>
            <th className="p-2">Last clicked</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {links.map((link) => (
            <tr key={link.code} className="border-t">
              {/* Clickable code */}
              <td
                className="p-2 font-mono cursor-pointer text-blue-600 hover:underline"
                onClick={() => handleOpen(link.code)}
              >
                {link.code}
              </td>

              {/* Target URL */}
              <td className="p-2 truncate max-w-xs" title={link.url}>
                {link.url}
              </td>

              {/* Clicks */}
              <td className="p-2">{link.clicks}</td>

              {/* Last clicked */}
              <td className="p-2">
                {link.lastClickedAt
                  ? new Date(link.lastClickedAt).toLocaleString()
                  : "-"}
              </td>

              {/* Actions */}
              <td className="p-2 flex gap-2">
                {/* Open button */}
                <button
                  className="text-sm text-blue-600 hover:underline"
                  onClick={() => handleOpen(link.code)}
                >
                  Open
                </button>

                {/* Stats */}
                <RouterLink
                  className="text-sm text-gray-700 hover:underline"
                  to={`/code/${link.code}`}
                >
                  Stats
                </RouterLink>

                {/* Delete */}
                {typeof onDelete === "function" && (
                  <button
                    className="text-sm text-red-600 hover:underline"
                    onClick={() => onDelete(link.code)}
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
