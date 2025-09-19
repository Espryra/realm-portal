import { BedrockPortal, Joinability, Modules } from "bedrock-portal";
import { Titles } from "prismarine-auth";
import { Sources, type Config } from "../types/fileManager";
import FileManager from "../utils/fileManager";
import Logger from "../utils/logger";

export default class Portal {
  private static Instance: BedrockPortal;

  public static async Init(): Promise<void> {
    const config = FileManager.Read<Config>(Sources.CONFIG);

    if (!config.server_ip || !config.server_port) {
      Logger.Error("Missing server IP or port.");
      return;
    }

    this.Instance = new BedrockPortal({
      authflow: {
        username: "",
        cache: "lib/account/",
        options: {
          flow: "live",
          authTitle: Titles.MinecraftNintendoSwitch,
        },
      },
      ip: config.server_ip,
      port: config.server_port,
      updatePresence: true,
      joinability: Joinability.FriendsOfFriends,
      //@ts-ignore
      world: {
        name: config.name ?? "Bedrock Portal",
        hostName: config.subname ?? "Click to Join!",
      },
    });

    this.Instance.use(Modules.UpdateMemberCount);
    this.Instance.use(Modules.AutoFriendAdd);
    this.Instance.use(Modules.AutoFriendAccept, {
      inviteOnAdd: true,
    });

    this.Instance.on("friendAdded", (player) => {
      const {
        profile: { gamertag: username, xuid },
      } = player;

      Logger.Info(`${username}:${xuid} has been added.`);
    });
    this.Instance.on("friendRemoved", (player) => {
      const {
        profile: { gamertag: username, xuid },
      } = player;

      Logger.Info(`${username}:${xuid} has been removed.`);
    });
    this.Instance.on("playerJoin", (player) => {
      const {
        profile: { gamertag: username, xuid },
      } = player;

      Logger.Info(`${username}:${xuid} has joined the portal.`);
    });
    this.Instance.on("playerLeave", (player) => {
      const {
        profile: { gamertag: username, xuid },
      } = player;

      Logger.Info(`${username}:${xuid} has been redirected.`);
    });

    await this.Instance.start();

    Logger.Success(
      `${this.Instance.host.profile?.displayName} has been started!`
    );
  }
}
