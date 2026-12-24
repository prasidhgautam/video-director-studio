import sys,json,opentimelineio as o
p=json.load(sys.stdin)
R=o.opentime.RationalTime
t=o.schema.Timeline(name=p['name'])
for kind in ['Video','Audio']:
 track=o.schema.Track(kind=kind)
 t.tracks.append(track)
 for i,c in enumerate(p['scenes']):
  ref=o.schema.ExternalReference(target_url=sys.argv[1],available_range=o.opentime.TimeRange(R(0,1000),R(p['duration']*1000,1000)))
  clip=o.schema.Clip(name=str(i+1),media_reference=ref,source_range=o.opentime.TimeRange(R(c['start']*1000,1000),R((c['end']-c['start'])*1000,1000)))
  clip.metadata['director']=dict(text=c['text'],effects=json.dumps(c.get('fx',{})))
  track.append(clip)
print(o.adapters.write_to_string(t,'otio_json'))
