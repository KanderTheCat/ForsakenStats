//STATS
const StatsFile = `
Joined Forsaken - 02.07.2025 (One round because friend dared me, <a href="https://www.youtube.com/watch?v=5bo2k4DvEng">video</a>)
Started playing Forsaken - 27.09.2025
Time Played: 52 days, 23 hours, 4 minutes and 38 seconds

Survivor Wins: 5781
Survivor Losses: 5075
Objectives Completed As Survivor: 14487

Killer Wins: 2820
Killer Losses: 718
Total Kills: 17307

Player Points ($): 75228$
Net Worth: 1366749$
R$ Spent: 2644 R$

Achievements: 111/112
Backgrounds: 25/25
`;

//GAMEPASSES
const GamepassFile = `
V.I.P, VIP.png
2x Emotes, 2xEmotes.png
Spec Ops Pack, SpecOpsPack.png
Azure Pack, AzurePack.png
Skin Pack #3, SkinPack3.png
Skin Pack #4, SkinPack4.png
Thanksgiving Bundle, ThanksgivingBundle.png
Black Friday Bundle, BlackFridayBundle.png
Christmas 2026 Pack, Christmas2026Pack.png
New Years 2026 Pack, NewYears2026Pack.png
Emote Pack #1, EmotePack1.png
Emote Pack #2, EmotePack2.png
Emote Pack #3, EmotePack3.png
Viral Emote Pack #1, ViralEmotePack1.png
Halloween Music Emote Pack, HalloweenMusicEmotePack.png
Viral Emote Pack #3, ViralEmotePack3.png
Forsaken Boombox, ForsakenBoombox.png
Golden Curse (Boombox), GoldenCurse.png
Spectre (Boombox), Spectre.png
Underground Cabin (Playlist), UndergroundCabin.png
`;

//KILLERS
const KillerFile = `
c00lkidd, c00lkidd.png, 276
Slasher, Slasher.png, 305
John Doe, JohnDoe.png, 308
Noli, Noli.png, 208
1x1x1x1, 1x1x1x1.png, 258
Guest 666, Guest666.png, 200
Nosferatu, Nosferatu.png, 243
Azure, Azure.png, 139
Stalker, Stalker.png, 84
`;

//SURVIVORS
const SurvivorFile = `
Elliot, Elliot.png, 147
Noob, Noob.png, 269
Shedletsky, Shedletsky.png, 172
Jane Doe, JaneDoe.png, 132
007n7, 007n7.png, 162
Builderman, Builderman.png, 126
Guest 1337, Guest1337.png, 158
Two Time, TwoTime.png, 447
Dusekkar, Dusekkar.png, 163
Taph, Taph.png, 245
Helperbot, Helperbot.png, 105
Veeronica, Veeronica.png, 215
Chance, Chance.png, 119
Ringmaster, Ringmaster.png, null
`;

function Stats(TargetElement, DataText) {
    const lines = DataText.split(/\r?\n/).map(line => line.trim());
    let HtmlOutput = '\n';
    lines.forEach(line => {
        HtmlOutput += (line === '') ? `<div class="white_line"></div>\n` : `<p>${line}</p>\n`;
    });
    TargetElement.innerHTML = `\n <h2>My Stats</h2>` + HtmlOutput;
}

function Gamepasses(TargetElement, DataText) {
    const lines = DataText.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    let HtmlOutput = '\n';
    lines.forEach(line => {
        const [name, icon, level] = line.split(',').map(item => item.trim());
        HtmlOutput +=
            `<section>
                <img src="assets/gamepasses/${icon}" alt="${name}">
                <div>
                    <h4>${name}</h4>
                </div>
            </section>\n`;
    });
    TargetElement.innerHTML = `\n <h2>Owned Gamepasses</h2><div class="white_line"></div>` + HtmlOutput;
}

function Levels(TargetElement, DataText, FolderName) {
    const lines = DataText.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    let HtmlOutput = '\n';
    lines.forEach(line => {
        const [name, render, level] = line.split(',').map(item => item.trim());
        HtmlOutput +=
            `<section>
                <img src="assets/renders/${FolderName}/${render}" onerror="this.src='assets/renders/PlaceholderCharacter.png';" alt="${name}">
                <div>
                    <h3>${name}</h3>
                    <h3>Level: ${level}</h3>
                    <button type="button" onclick="ToSkins('${name}')">Skins</button>
                </div>
            </section>\n`;
    });
    TargetElement.innerHTML = HtmlOutput;
}

window.addEventListener('DOMContentLoaded', () => {
    const StatsTag = document.getElementById('stats');
    const GamepassTag = document.getElementById('gamepasses');
    const KillerTag = document.getElementById('killers');
    const SurvivorTag = document.getElementById('survivors');
    Stats(StatsTag, StatsFile);
    Gamepasses(GamepassTag, GamepassFile);
    Levels(KillerTag, KillerFile, 'killers');
    Levels(SurvivorTag, SurvivorFile, 'survivors');
});
