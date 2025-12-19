
/**
 * Parses M3U playlist content into a structured array of channels.
 *
 * Logic:
 * 1. Normalize line endings to \n.
 * 2. Split by lines.
 * 3. Iterate through lines.
 * 4. If line starts with #EXTINF, parse attributes (tvg-id, tvg-name, tvg-logo, group-title) and the display name.
 * 5. The next non-empty, non-comment line is treated as the URL.
 *
 * @param {string} content - The M3U file content.
 * @returns {Array} Array of channel objects.
 */
export const parseM3U = (content) => {
  const lines = content.split(/\r?\n/);
  const channels = [];
  let currentChannel = null;

  for (let line of lines) {
    line = line.trim();
    if (!line) continue;

    if (line.startsWith('#EXTINF:')) {
      // Parse #EXTINF line

      const info = {};

      // Extract duration (usually -1 for live streams)
      const durationMatch = line.match(/#EXTINF:(-?\d+)/);
      if (durationMatch) {
        info.duration = durationMatch[1];
      }

      // Helper to extract attributes by key
      const getAttr = (key) => {
        // Simple regex for key="value"
        const regex = new RegExp(`${key}="([^"]*)"`);
        const match = line.match(regex);
        return match ? match[1] : null;
      };

      info.id = getAttr('tvg-id') || getAttr('id') || `ch-${channels.length + 1}`;
      info.logo = getAttr('tvg-logo');
      info.group = getAttr('group-title') || 'Uncategorized';

      // Extract Title/Display Name robustly
      // Strategy: Remove #EXTINF:duration, then remove attributes, then clean up.
      let title = line;

      // Remove #EXTINF:duration
      title = title.replace(/^#EXTINF:[-0-9]+/, '');

      // Remove all attributes key="value"
      title = title.replace(/[a-zA-Z-]+="[^"]*"/g, '');

      title = title.trim();

      // If starts with comma (separator), remove it
      if (title.startsWith(',')) {
          title = title.substring(1).trim();
      }

      info.displayName = title;
      info.name = getAttr('tvg-name') || title || 'Unknown Channel';

      currentChannel = info;

    } else if (line.startsWith('#')) {
      // Ignore other directives for now
      continue;
    } else {
      // This line is likely the URL
      if (currentChannel) {
        currentChannel.url = line;
        channels.push(currentChannel);
        currentChannel = null;
      }
    }
  }

  return channels;
};
