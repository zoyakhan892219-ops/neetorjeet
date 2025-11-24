import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const PhysicsChaptersPage: React.FC = () => {
  const navigate = useNavigate();
  useEffect(() => {
    // Redirect to the new generic route
    navigate('/chapters/physics', { replace: true });
  }, [navigate]);
  return null;
};