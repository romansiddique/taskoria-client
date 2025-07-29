import React, { useEffect } from 'react';
import WorkerStates from './workerHome/WorkerStates';
import WorkerApprovedSub from './workerHome/WorkerApprovedSub';

const DashHomeWorker = () => {
  // title
      useEffect(() => {
        document.title = "Dashboard | Worker Home";
      }, []);
  return (
    <div>
      <WorkerStates />
    </div>
  );
};

export default DashHomeWorker;