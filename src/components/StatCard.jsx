import React from 'react';
import PropTypes from 'prop-types';

/**
 * A reusable stat card component for admin dashboard tiles.
 * @param {object} props
 * @param {string} props.title - The label displayed at the bottom of the card.
 * @param {string|number} props.value - The main stat value displayed prominently.
 * @param {string} props.icon - An emoji string rendered inside the colored circle.
 * @param {string} props.color - A Tailwind background color class (e.g. 'bg-indigo-500').
 * @returns {JSX.Element}
 */
export default function StatCard({ title, value, icon, color }) {
  return (
    <div className="rounded-xl bg-white shadow-md p-6">
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${color}`}
      >
        {icon}
      </div>
      <div className="mt-4 text-3xl font-bold text-gray-800">{value}</div>
      <div className="mt-1 text-sm text-gray-500">{title}</div>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};
