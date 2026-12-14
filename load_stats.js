//STATS
const StatsFile = `
Joined Forsaken - 02.07.2025 (One round because friend dared me, <a href="https://www.youtube.com/watch?v=5bo2k4DvEng">video</a>)
Started playing Forsaken - 27.09.2025
Time Played: 51 days, 7 hours, 46 minutes and 21 seconds

Survivor Wins: 5627
Survivor Losses: 4919
Objectives Completed As Survivor: 14270

Killer Wins: 2746
Killer Losses: 701
Total Kills: 16857

Player Points ($): 67713$
Net Worth: 1335527$
R$ Spent: 1646 R$

Achievements: 111/111
Backgrounds: 18/20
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
Emote Pack #1, EmotePack1.png
Emote Pack #2, EmotePack2.png
Emote Pack #3, EmotePack3.png
Viral Emote Pack #1, ViralEmotePack1.png
Halloween Music Emote Pack, HalloweenMusicEmotePack.png
Forsaken Boombox, ForsakenBoombox.png
Golden Curse (Boombox), GoldenCurse.png
Spectre (Boombox), Spectre.png
Underground Cabin (Playlist), UndergroundCabin.png
`;

//KILLERS
const KillerFile = `
c00lkidd, c00lkidd.png, 275
Slasher, Slasher.png, 303
John Doe, JohnDoe.png, 306
Noli, Noli.png, 207
1x1x1x1, 1x1x1x1.png, 257
Guest 666, Guest666.png, 196
Nosferatu, Nosferatu.png, 240
Azure, Azure.png, 136
Stalker, Stalker.png, null
`;

//SURVIVORS
const SurvivorFile = `
Elliot, Elliot.png, 146
Noob, Noob.png, 260
Shedletsky, Shedletsky.png, 170
Jane Doe, JaneDoe.png, 131
007n7, 007n7.png, 161
Builderman, Builderman.png, 125
Guest 1337, Guest1337.png, 157
Two Time, TwoTime.png, 443
Dusekkar, Dusekkar.png, 161
Taph, Taph.png, 229
Helperbot, Helperbot.png, 104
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
