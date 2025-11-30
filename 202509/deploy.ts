import { Client } from 'basic-ftp'
import fs from 'fs/promises'
import jsonfile from 'jsonfile'
import path from 'path'

/**
 * FTP設定ファイルを読み込んでファイルをアップロード
 * v.0.1.0
 * updated by: 2025.2.19
 */
const ftpConfigFilename = ".ftpconfig";
const ftpConfigArg = process.argv.includes('--ftpconfig') ? ftpConfigFilename + process.argv[process.argv.indexOf('--ftpconfig') + 1] : ftpConfigFilename

const currentPath = process.cwd()
let ftpConfig
try {
  ftpConfig = jsonfile.readFileSync(path.join(currentPath, ftpConfigArg))
} catch (err: any) {
  console.error('FTP設定ファイルが見つかりません。')
  process.exit(1)
}
// 以下の変数をあなたのFTPサーバーの情報に置き換えてください
const FTP_SERVER = ftpConfig.FTP_SERVER
const FTP_USER = ftpConfig.FTP_USER
const FTP_PASS = ftpConfig.FTP_PASS
let remoteDirectory = ftpConfig.remoteDirectory
let localDirectory = ftpConfig.localDirectory
const remoteDirectoryExName = process.argv.includes('--rdexname') ? "" + process.argv[process.argv.indexOf('--rdexname') + 1] : ''
const localDirectoryExname = process.argv.includes('--ldexname') ? "_" + process.argv[process.argv.indexOf('--ldexname') + 1] : ''
if (remoteDirectoryExName) remoteDirectory = remoteDirectory.slice(0, -1) + remoteDirectoryExName
if (localDirectoryExname) localDirectory = localDirectory.slice(0, -1) + localDirectoryExname

// FTPクライアントを作成
const ftpClient = new Client()

// 黒色と太字のANSIエスケープコードを設定
const blackBold = '\x1b[30;1m'
// 赤色と太字のANSIエスケープコードを設定
const redBold = '\x1b[31;1m'
// 緑色と太字のANSIエスケープコードを設定
const greenBold = '\x1b[32;1m'

// ANSIエスケープコードでスタイルをリセット
const resetStyle = '\x1b[0m'

// アップロードに失敗したファイルのリストを保存
const failedFiles: string[] = []

// フォルダーを再帰的に削除する
async function clearWorkingDir(localDirPath: string, remoteDirPath: string) {
  try {
    await ftpClient.cd(remoteDirPath)
    const items = await ftpClient.list()

    const localFiles = await fs.readdir(localDirPath)

    for (const item of items) {
      const localFilePath = path.join(localDirPath, item.name)
      const remoteFilePath = path.join(remoteDirPath, item.name)

      const localFileExists = localFiles.includes(item.name)

      if (!localFileExists && !item.isDirectory) {
        console.log(
          blackBold,
          `リモートファイル「${item.name}」はローカルに存在しないため、削除されません。`,
          resetStyle
        )
        continue
      }

      if (item.isDirectory) {
        await clearWorkingDir(localFilePath, remoteFilePath)
        await ftpClient.cd('..')
      } else {
        await ftpClient.remove(remoteFilePath)
      }
    }
  } catch (err: any) {
    console.error(
      `ディレクトリ ${remoteDirPath} が存在しないかアクセスできません。エラーメッセージ: ${err.message}`
    )
  }
}

// フォルダー内のすべてのファイルを再帰的にアップロードする
async function uploadDir(localDirPath: string, remoteDirPath: string) {
  let localFilePath = ''
  try {
    // debug
    // ftpClient.ftp.verbose = true;
    const files = await fs.readdir(localDirPath)

    for (const file of files) {
      if (file === '.DS_Store') {
        // .DS_Storeファイルを無視する
        continue
      }
      localFilePath = path.join(localDirPath, file)
      const remoteFilePath = path.join(remoteDirPath, file)

      const stat = await fs.stat(localFilePath)
      if (stat.isDirectory()) {
        // リモートディレクトリが存在することを確認してから再帰的にアップロード
        await ftpClient.ensureDir(remoteFilePath)
        await uploadDir(localFilePath, remoteFilePath) // サブフォルダーを再帰的に処理
      } else {
        await ftpClient.uploadFrom(localFilePath, remoteFilePath) // 既存のファイルを上書き
        console.log(
          blackBold,
          `FTPサーバーに ${localFilePath} をアップロードしました。`,
          resetStyle
        )
      }
    }
  } catch (err) {
    // アップロードに失敗したファイルをリストに追加
    failedFiles.push(localFilePath)

    // エラー処理時に赤色と太字のスタイルを使用
    console.error(
      redBold,
      'ファイルのアップロード中にエラーが発生しました。',
      err,
      resetStyle
    )
  }
}

/**
 * FTPサーバーに接続してファイルをアップロード
 * v.0.1.1
 * updated by: 2025.1.24
 */
async function connectAndUpload() {
  // debug
  // ftpClient.ftp.verbose = true;
  let error = false
  try {
    await ftpClient.access({
      host: FTP_SERVER,
      user: FTP_USER,
      password: FTP_PASS,
    })
    console.log(`FTPサーバー ${FTP_SERVER} に接続しました。`)
    await ftpClient.ensureDir(remoteDirectory)
    console.log(
      blackBold,
      `「${remoteDirectory}」フォルダーを削除しています。`,
      resetStyle
    )
    await clearWorkingDir(localDirectory, remoteDirectory)
    console.log(
      blackBold,
      `「${remoteDirectory}」フォルダーを削除しました。`,
      resetStyle
    )
    await uploadDir(localDirectory, remoteDirectory)
  } catch (err) {
    error = true
    console.error('ファイルのアップロード中にエラーが発生しました。', err)
    return
  } finally {
    ftpClient.close()
    // アップロードに失敗したファイルのリストを出力
    if (!error) {
      if (failedFiles.length > 0) {
        console.error(
          redBold,
          '以下のファイルのアップロードに失敗しました:',
          resetStyle
        )
        failedFiles.forEach((file) => {
          console.error(redBold, file, resetStyle)
        })
      } else {
        // 失敗したファイルがない場合、「すべてのファイルが正常にアップロードされました！」と表示
        // get now dateandtime
        const now = new Date()
        const year = now.getFullYear()
        const month = ('0' + (now.getMonth() + 1)).slice(-2)
        const day = ('0' + now.getDate()).slice(-2)
        const hour = ('0' + now.getHours()).slice(-2)
        const minute = ('0' + now.getMinutes()).slice(-2)
        const second = ('0' + now.getSeconds()).slice(-2)
        const nowDateandTime = `${year}/${month}/${day} ${hour}:${minute}:${second}`
        console.log(
          greenBold,
          `${nowDateandTime} すべてのファイルが正常にアップロードされました！`,
          `https://${FTP_SERVER}${remoteDirectory} よりご確認ください。`,
          resetStyle
        )
      }
    }
  }
}

// FTPサーバーに接続してファイルをアップロード
connectAndUpload()
