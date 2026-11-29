import React from 'react';
import { Box, Grid, Link, Stack, Typography ,AppBar ,Toolbar ,
   Button
} from '@mui/material';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

const FilterHeader = ({access_token,linkColumns, filterByPrice,filterByRating,
    filterByAvailableRooms,filterByCancellationAllowed, backToSearch}) =>{
    return (
     <AppBar position="static">
      <Toolbar>
        {/* Main horizontal Stack spanning the full width of the Toolbar */}
        <Stack
          direction="row"
          alignItems="center"
          spacing={2}
          sx={{ width: '100%' }}
        >
          {/* Left: Menu Icon + Brand Title */}
         
          {/* flexGrow: 1 pushes everything after it to the far right */}
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Filter By
          </Typography>

          {/* Right: Navigation Links / Action Buttons */}
          <Stack direction="row" spacing={1}>
            {
             linkColumns && linkColumns.length>0 &&
            linkColumns.map((item) => (
                item.label === 'Pricing'?(
                     <Button color="inherit" onClick={()=>filterByPrice()}>{item.label}</Button> 
                ):
                 item.label === 'Available Rooms'?(
                    <Button color="inherit" onClick={()=>filterByAvailableRooms()}>{item.label}</Button>
                  ) :
                 item.label === 'Ratings' ?(
                     <Button color="inherit" onClick={()=>filterByRating()}>{item.label}</Button>
                ) :
                item.label === 'Cancellation Allowed?' ?(
                     <Button color="inherit" onClick={()=>filterByCancellationAllowed()}>{item.label}</Button>
                ):
                 <Button color="inherit">{item.label}</Button> 

                
             ))
            }
            <Button variant="outlined" color="inherit" 
            onClick = {()=>backToSearch()}
            >
              Back to Search
            </Button>
          </Stack>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default FilterHeader