-- Handles openinbrave://watch?v=VIDEO_ID links from the Firefox extension:
-- opens https://www.youtube.com/watch?v=VIDEO_ID in Brave, then quits.
-- Anything that is not a plain YouTube video ID is ignored.
on open location theURL
	try
		do shell script "/bin/sh -c " & quoted form of "id=$(printf '%s' \"$1\" | sed -nE 's#^openinbrave://watch[?]v=([A-Za-z0-9_-]{11})$#\\1#p'); if [ -n \"$id\" ]; then open -a 'Brave Browser' \"https://www.youtube.com/watch?v=$id\"; fi" & " sh " & quoted form of theURL
	end try
end open location
