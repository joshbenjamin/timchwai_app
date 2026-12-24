import React from 'react';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import InputBase from '@mui/material/InputBase';

const MIN_LETTERS = 2;
const filterOptions = createFilterOptions({ ignoreAccents: true, limit: 40, trim: true });

// Name search over the full player list. Nothing is listed until two letters are
// typed, and only the first matches are drawn.
const PlayerNameInput = ({ options, inputValue, onInputChange, label, placeholder, placement = 'top', ...props }) => (
  <Autocomplete
    autoHighlight
    forcePopupIcon={false}
    options={options}
    filterOptions={(all, state) =>
      state.inputValue.trim().length < MIN_LETTERS ? [] : filterOptions(all, state)
    }
    noOptionsText={
      inputValue.trim().length < MIN_LETTERS ? 'Type at least two letters' : 'No players found'
    }
    inputValue={inputValue}
    onInputChange={onInputChange}
    componentsProps={{
      popper: { placement },
      paper: {
        sx: {
          my: 0.75,
          bgcolor: '#FFFFFF',
          color: '#08301F',
          '& .MuiAutocomplete-noOptions': { color: '#4C6B5A' },
          '& .MuiAutocomplete-option.Mui-focused': { bgcolor: '#CFE5D6 !important' },
        },
      },
    }}
    sx={{ flex: 1, minWidth: 0 }}
    renderInput={(params) => (
      <InputBase
        ref={params.InputProps.ref}
        id={params.id}
        fullWidth
        placeholder={placeholder}
        inputProps={{ ...params.inputProps, 'aria-label': label }}
        sx={{
          height: 52,
          px: 1.75,
          borderRadius: 1,
          fontSize: '1.125rem',
          bgcolor: '#FFFFFF',
          color: '#08301F',
          '& input::placeholder': { color: '#4C6B5A', opacity: 1 },
          '&.Mui-focused': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: 2 },
        }}
      />
    )}
    {...props}
  />
);

export default PlayerNameInput;
