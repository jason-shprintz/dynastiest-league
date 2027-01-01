import { CurrentChampion } from '../../types';
import {
  ChampionSection,
  ChampionCard,
  ChampionBadge,
  ChampionTeam,
  ChampionOwner,
  ChampionStats,
  ChampionStat,
  PlayoffRun,
} from './Champion.styles';

const currentChampion: CurrentChampion = {
  team: 'Bowers to the People',
  owner: 'UzUrHead',
  year: '2026',
  record: '8-6',
  points: 1668.76,
  playoffRun: {
    semifinals: '170.24-147.50',
    finals: '119.04-102.94',
  },
};

/**
 * Displays the reigning fantasy league champion's information.
 *
 * Renders a styled card showcasing the current champion with their team name,
 * owner, championship year, regular season record, total points, and playoff run details.
 *
 * @returns A React component displaying the champion's information card
 *
 * @example
 * ```tsx
 * <Champion />
 * ```
 */
const Champion = () => {
  return (
    <ChampionSection>
      <ChampionCard>
        <ChampionBadge>Reigning Champion</ChampionBadge>
        <ChampionTeam>{currentChampion.team}</ChampionTeam>
        <ChampionOwner>Owner: 👑 {currentChampion.owner}</ChampionOwner>
        <ChampionStats>
          <ChampionStat>
            <span className="label">Championship Year:</span>
            <span className="value">{currentChampion.year}</span>
          </ChampionStat>
          <ChampionStat>
            <span className="label">Regular Season:</span>
            <span className="value">{currentChampion.record}</span>
          </ChampionStat>
          <ChampionStat>
            <span className="label">Total Points:</span>
            <span className="value">{currentChampion.points}</span>
          </ChampionStat>
        </ChampionStats>
        <PlayoffRun>
          <h3>Championship Run</h3>
          <p>Semifinals: {currentChampion.playoffRun.semifinals}</p>
          <p>Finals: {currentChampion.playoffRun.finals}</p>
        </PlayoffRun>
      </ChampionCard>
    </ChampionSection>
  );
};

export default Champion;
