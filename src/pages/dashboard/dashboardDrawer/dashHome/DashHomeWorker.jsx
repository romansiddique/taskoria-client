import React from 'react';
import WorkerStates from './workerHome/WorkerStates';
import WorkerApprovedSub from './workerHome/WorkerApprovedSub';

const DashHomeWorker = () => {
  return (
    <div>
      <WorkerStates />
      <WorkerApprovedSub/>
    </div>
  );
};

export default DashHomeWorker;