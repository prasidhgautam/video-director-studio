"""Self-contained Studio workflow selection, independent of host installations."""
from pathlib import Path
import re
ROOT=SKILL=Path(__file__).resolve().parents[1]
WORKFLOWS={
 'brief': ('brief client campaign', 'Record the audience, format, language, asset rights and review criteria.'),
 'ingest': ('footage video clip', 'Import a local raw video, keeping the camera original unchanged.'),
 'reference': ('reference style match palette', 'Compare progress and inspect cuts, estimated motion and palette swatches.'),
 'assembly': ('trim edit remove split reorder clip', 'Set source in and out, split at the playhead and reorder scenes.'),
 'captions': ('speech captions caption subtitles transcribe dialogue', 'Use optional local speech timings or write captions, then choose a caption preset.'),
 'artwork': ('logo design image overlay cutout', 'Import cleared artwork and inspect transparency and foreground edges.'),
 'cutaway': ('broll cutaway presenter interview', 'Select a muted cutaway for the scene while preserving source dialogue.'),
 'graphics': ('motion chart infographic typography graphic title launch campaign', 'Choose compatible preset families, set values and inspect text overlap.'),
 'camera': ('camera zoom punch movement', 'Combine framing with a single camera move and check crop safety.'),
 'colour': ('color colour grade palette', 'Compare a grade with the source and inspect skin tones and contrast.'),
 'map': ('map world pin location', 'Place a coordinate on the offline world map and add it as an overlay.'),
 'sound': ('audio music beat voice voiceover narration', 'Import authorized audio or record narration. Inspect peaks and set scene gain.'),
 'review': ('review storyboard', 'Preview the full sequence. Leave scene and storyboard decisions to the user.'),
 'handoff': ('export timeline delivery handoff render', 'After approval, inspect MP4, rights report and timeline metadata.')
}
def route(brief):
    words=set(re.findall('[a-z0-9]+',brief.lower().replace('b-roll','broll')))
    return [k for k,(terms,_) in WORKFLOWS.items()
            if k in ('brief','ingest','review') or words.intersection(terms.split())]
