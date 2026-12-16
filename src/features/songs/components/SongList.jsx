import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'

function SongList({ searchText, onSearchChange, matchingSongs, onSelectSong }) {
    return (
        <section>
            <TextField
                id="song-search"
                label="Search songs or artists"
                type="search"
                value={searchText}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Type a song or artist name"
                fullWidth
                margin="normal"
            />

            <h2>Songs</h2>
            {matchingSongs.length > 0 ? (
                <ol className="song-list">
                    {matchingSongs.map((song) => (
                        <li key={song.id}>
                            <Card className="song-list-item" variant="outlined">
                                <div className="song-list-info">
                                    <h3>{song.title}</h3>
                                    <p>{song.artist}</p>
                                </div>
                                <Button
                                    variant="contained"
                                    type="button"
                                    onClick={() => onSelectSong(song)}
                                >
                                    View Details
                                </Button>
                            </Card>
                        </li>

                    ))}
                </ol>
            ) : (
                <p>No matching songs found.</p>
            )
            }
        </section>
    )
}
export default SongList