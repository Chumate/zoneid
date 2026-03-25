module.exports = function zoneid(mod) {
    mod.command.add('zoneid', () => {
        mod.command.message(`Current zone ID: ${mod.game.me.zone}`);
    });

    mod.game.on('change_zone', (zone) => {
        mod.command.message(`Entered zone: ${zone}`);
    });

    mod.game.on('enter_game', () => {
        mod.command.message(`You are in zone: ${mod.game.me.zone}`);
    });
};
