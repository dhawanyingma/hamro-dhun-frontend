import Card from "@mui/material/Card"

function SongDetails({ selectedSong }) {
    return (
        <Card 
        component="section"
        aria-labelledby="song-details-title"
        className="song-details">

            <h2 id="song-details-title" className="song-details_title">{selectedSong.title}</h2>
            <p className="song-details_artist">{selectedSong.artist}</p>

            <h3 className="song-details_section-title">Lyrics</h3>
            <p className="song-lyrics">{selectedSong.lyrics}</p>

            <h3 className="song-details_section-title">Chords</h3>
            <p className="song-details_chords">{selectedSong.chords}</p>
        </Card>
    )
}

export default SongDetails