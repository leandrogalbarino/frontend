import { Button, Dialog, DialogActions, DialogTitle } from '@mui/material';
import { Fragment } from 'react';

export default function TodoDetails({
  todoDetails,
  openDialog,
  setOpenDialog,
}) {

  return (
    <Fragment>
      <Dialog close={() => setOpenDialog(false)} open={openDialog}>
        <DialogTitle>{`USER_ID: ${todoDetails?.userId}`}</DialogTitle>
        <DialogTitle>{`ID: ${todoDetails?.id}`}</DialogTitle>
        <DialogTitle>{`TODO: ${todoDetails?.todo}`}</DialogTitle>
        <DialogTitle>{`COMPLETED: ${todoDetails?.completed}`}</DialogTitle>
        {console.log(todoDetails)}

        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Fragment>
  );
}
