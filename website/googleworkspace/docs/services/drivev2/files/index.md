--- 
title: files
hide_title: false
hide_table_of_contents: false
keywords:
  - files
  - drivev2
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the files resource in the googleworkspace drivev2 service using SQL"
custom_edit_url: null
image: /img/stackql-googleworkspace-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>files</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="files" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivev2.files" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The ID of the file.</td>
</tr>
<tr>
    <td><CopyableCode code="alternateLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link for opening the file in a relevant Google editor or viewer.</td>
</tr>
<tr>
    <td><CopyableCode code="appDataContents" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this file is in the Application Data folder.</td>
</tr>
<tr>
    <td><CopyableCode code="canComment" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: Use `capabilities/canComment` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="canReadRevisions" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: Use `capabilities/canReadRevisions` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="capabilities" /></td>
    <td><code>object</code></td>
    <td>Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take.</td>
</tr>
<tr>
    <td><CopyableCode code="clientEncryptionDetails" /></td>
    <td><code>object</code></td>
    <td>Client Side Encryption related details. Contains details about the encryption state of the file and details regarding the encryption mechanism that clients need to use when decrypting the contents of this item. This will only be present on files and not on folders or shortcuts. (id: ClientEncryptionDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="contentRestrictions" /></td>
    <td><code>array</code></td>
    <td>Restrictions for accessing the content of the file. Only populated if such a restriction exists.</td>
</tr>
<tr>
    <td><CopyableCode code="copyRequiresWriterPermission" /></td>
    <td><code>boolean</code></td>
    <td>Whether the options to copy, print, or download this file, should be disabled for readers and commenters.</td>
</tr>
<tr>
    <td><CopyableCode code="copyable" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: Use `capabilities/canCopy` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="createdDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Create time for this file (formatted RFC 3339 timestamp).</td>
</tr>
<tr>
    <td><CopyableCode code="defaultOpenWithLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to open this file with the user's default app for this file. Only populated when the drive.apps.readonly scope is used.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A short description of the file.</td>
</tr>
<tr>
    <td><CopyableCode code="downloadUrl" /></td>
    <td><code>string</code></td>
    <td>Output only. Short lived download URL for the file. This field is only populated for files with content stored in Google Drive; it is not populated for Google Docs or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="driveId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="editable" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: Use `capabilities/canEdit` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="embedLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link for embedding the file.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. ETag of the file.</td>
</tr>
<tr>
    <td><CopyableCode code="explicitlyTrashed" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this file has been explicitly trashed, as opposed to recursively trashed.</td>
</tr>
<tr>
    <td><CopyableCode code="exportLinks" /></td>
    <td><code>object</code></td>
    <td>Output only. Links for exporting Docs Editors files to specific formats.</td>
</tr>
<tr>
    <td><CopyableCode code="fileExtension" /></td>
    <td><code>string</code></td>
    <td>Output only. The final component of `fullFileExtension` with trailing text that does not appear to be part of the extension removed. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="fileSize" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Size in bytes of blobs and first party editor files. Won't be populated for files that have no size, like shortcuts and folders.</td>
</tr>
<tr>
    <td><CopyableCode code="folderColorRgb" /></td>
    <td><code>string</code></td>
    <td>Folder color as an RGB hex string if the file is a folder or a shortcut to a folder. The list of supported colors is available in the folderColorPalette field of the About resource. If an unsupported color is specified, it will be changed to the closest color in the palette.</td>
</tr>
<tr>
    <td><CopyableCode code="fullFileExtension" /></td>
    <td><code>string</code></td>
    <td>Output only. The full file extension; extracted from the title. May contain multiple concatenated extensions, such as "tar.gz". Removing an extension from the title does not clear this field; however, changing the extension on the title does update this field. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="hasAugmentedPermissions" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="hasThumbnail" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.</td>
</tr>
<tr>
    <td><CopyableCode code="headRevisionId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the file's head revision. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="iconLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the file's icon.</td>
</tr>
<tr>
    <td><CopyableCode code="imageMediaMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata about image media. This will only be present for image types, and its contents will depend on what can be parsed from the image content.</td>
</tr>
<tr>
    <td><CopyableCode code="indexableText" /></td>
    <td><code>object</code></td>
    <td>Indexable text attributes for the file (can only be written)</td>
</tr>
<tr>
    <td><CopyableCode code="inheritedPermissionsDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether this file has inherited permissions disabled. Inherited permissions are enabled by default.</td>
</tr>
<tr>
    <td><CopyableCode code="isAppAuthorized" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file was created or opened by the requesting app.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of file. This is always `drive#file`. (default: drive#file)</td>
</tr>
<tr>
    <td><CopyableCode code="labelInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. An overview of the labels on the file.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A group of labels for the file.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifyingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifyingUserName" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the last user to modify this file.</td>
</tr>
<tr>
    <td><CopyableCode code="lastViewedByMeDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last time this file was viewed by the user (formatted RFC 3339 timestamp).</td>
</tr>
<tr>
    <td><CopyableCode code="linkShareMetadata" /></td>
    <td><code>object</code></td>
    <td>Contains details about the link URLs that clients are using to refer to this item.</td>
</tr>
<tr>
    <td><CopyableCode code="markedViewedByMeDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="md5Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. An MD5 checksum for the content of this file. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="mimeType" /></td>
    <td><code>string</code></td>
    <td>The MIME type of the file. This is only mutable on update when uploading new content. This field can be left blank, and the mimetype will be determined from the uploaded content's MIME type.</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedByMeDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last time this file was modified by the user (formatted RFC 3339 timestamp). Note that setting modifiedDate will also update the modifiedByMe date for the user which set the date.</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last time this file was modified by anyone (formatted RFC 3339 timestamp). This is only mutable on update when the setModifiedDate parameter is set.</td>
</tr>
<tr>
    <td><CopyableCode code="openWithLinks" /></td>
    <td><code>object</code></td>
    <td>Output only. A map of the id of each of the user's apps to a link to open this file with that app. Only populated when the drive.apps.readonly scope is used.</td>
</tr>
<tr>
    <td><CopyableCode code="originalFilename" /></td>
    <td><code>string</code></td>
    <td>The original filename of the uploaded content if available, or else the original value of the `title` field. This is only available for files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="ownedByMe" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file is owned by the current user. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="ownerNames" /></td>
    <td><code>array</code></td>
    <td>Output only. Name(s) of the owner(s) of this file. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="owners" /></td>
    <td><code>array</code></td>
    <td>Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="parents" /></td>
    <td><code>array</code></td>
    <td>The ID of the parent folder containing the file. A file can only have one parent folder; specifying multiple parents isn't supported. If not specified as part of an insert request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parent of the source file. Update requests must use the `addParents` and `removeParents` parameters to modify the parents list.</td>
</tr>
<tr>
    <td><CopyableCode code="permissionIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of permission IDs for users with access to this file.</td>
</tr>
<tr>
    <td><CopyableCode code="permissions" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of permissions for users with access to this file. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>array</code></td>
    <td>The list of properties.</td>
</tr>
<tr>
    <td><CopyableCode code="quotaBytesUsed" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of quota bytes used by this file.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceKey" /></td>
    <td><code>string</code></td>
    <td>Output only. A key needed to access the item via a shared link.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link back to this file.</td>
</tr>
<tr>
    <td><CopyableCode code="sha1Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="sha256Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="shareable" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: Use `capabilities/canShare` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="shared" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file has been shared. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="sharedWithMeDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Time at which this file was shared with the user (formatted RFC 3339 timestamp).</td>
</tr>
<tr>
    <td><CopyableCode code="sharingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="shortcutDetails" /></td>
    <td><code>object</code></td>
    <td>Shortcut file details. Only populated for shortcut files, which have the mimeType field set to `application/vnd.google-apps.shortcut`. Can only be set on `files.insert` requests.</td>
</tr>
<tr>
    <td><CopyableCode code="spaces" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of spaces which contain the file. Supported values are `drive`, `appDataFolder` and `photos`.</td>
</tr>
<tr>
    <td><CopyableCode code="teamDriveId" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated: Use `driveId` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="thumbnail" /></td>
    <td><code>object</code></td>
    <td>A thumbnail for the file. This will only be used if a standard thumbnail cannot be generated.</td>
</tr>
<tr>
    <td><CopyableCode code="thumbnailLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Not intended for direct usage on web applications due to [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS), consider using a proxy server. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in `Files.thumbnailLink` must be fetched using a credentialed request.</td>
</tr>
<tr>
    <td><CopyableCode code="thumbnailVersion" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The thumbnail version for use in thumbnail cache invalidation.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>The title of this file. Note that for immutable items such as the top level folders of shared drives, My Drive root folder, and Application Data folder the title is constant.</td>
</tr>
<tr>
    <td><CopyableCode code="trashedDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time that the item was trashed (formatted RFC 3339 timestamp). Only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="trashingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="userPermission" /></td>
    <td><code>object</code></td>
    <td>A permission for a file. A permission grants a user, group, domain, or the world access to a file or a folder hierarchy. Some resource methods (such as `permissions.update`) require a `permissionId`. Use the `permissions.list` method to retrieve the ID for a file, folder, or shared drive. (id: Permission)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the requesting user.</td>
</tr>
<tr>
    <td><CopyableCode code="videoMediaMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata about video media. This will only be present for video types.</td>
</tr>
<tr>
    <td><CopyableCode code="webContentLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link for downloading the content of the file in a browser using cookie based authentication. In cases where the content is shared publicly, the content can be downloaded without any credentials.</td>
</tr>
<tr>
    <td><CopyableCode code="webViewLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link only available on public folders for viewing their static web assets (HTML, CSS, JS, etc) via Google Drive's Website Hosting.</td>
</tr>
<tr>
    <td><CopyableCode code="writersCanShare" /></td>
    <td><code>boolean</code></td>
    <td>Whether writers can share the document with other users. Not populated for items in shared drives.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The ID of the file.</td>
</tr>
<tr>
    <td><CopyableCode code="alternateLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link for opening the file in a relevant Google editor or viewer.</td>
</tr>
<tr>
    <td><CopyableCode code="appDataContents" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this file is in the Application Data folder.</td>
</tr>
<tr>
    <td><CopyableCode code="canComment" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: Use `capabilities/canComment` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="canReadRevisions" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: Use `capabilities/canReadRevisions` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="capabilities" /></td>
    <td><code>object</code></td>
    <td>Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take.</td>
</tr>
<tr>
    <td><CopyableCode code="clientEncryptionDetails" /></td>
    <td><code>object</code></td>
    <td>Client Side Encryption related details. Contains details about the encryption state of the file and details regarding the encryption mechanism that clients need to use when decrypting the contents of this item. This will only be present on files and not on folders or shortcuts. (id: ClientEncryptionDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="contentRestrictions" /></td>
    <td><code>array</code></td>
    <td>Restrictions for accessing the content of the file. Only populated if such a restriction exists.</td>
</tr>
<tr>
    <td><CopyableCode code="copyRequiresWriterPermission" /></td>
    <td><code>boolean</code></td>
    <td>Whether the options to copy, print, or download this file, should be disabled for readers and commenters.</td>
</tr>
<tr>
    <td><CopyableCode code="copyable" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: Use `capabilities/canCopy` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="createdDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Create time for this file (formatted RFC 3339 timestamp).</td>
</tr>
<tr>
    <td><CopyableCode code="defaultOpenWithLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to open this file with the user's default app for this file. Only populated when the drive.apps.readonly scope is used.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A short description of the file.</td>
</tr>
<tr>
    <td><CopyableCode code="downloadUrl" /></td>
    <td><code>string</code></td>
    <td>Output only. Short lived download URL for the file. This field is only populated for files with content stored in Google Drive; it is not populated for Google Docs or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="driveId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="editable" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: Use `capabilities/canEdit` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="embedLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link for embedding the file.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. ETag of the file.</td>
</tr>
<tr>
    <td><CopyableCode code="explicitlyTrashed" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this file has been explicitly trashed, as opposed to recursively trashed.</td>
</tr>
<tr>
    <td><CopyableCode code="exportLinks" /></td>
    <td><code>object</code></td>
    <td>Output only. Links for exporting Docs Editors files to specific formats.</td>
</tr>
<tr>
    <td><CopyableCode code="fileExtension" /></td>
    <td><code>string</code></td>
    <td>Output only. The final component of `fullFileExtension` with trailing text that does not appear to be part of the extension removed. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="fileSize" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Size in bytes of blobs and first party editor files. Won't be populated for files that have no size, like shortcuts and folders.</td>
</tr>
<tr>
    <td><CopyableCode code="folderColorRgb" /></td>
    <td><code>string</code></td>
    <td>Folder color as an RGB hex string if the file is a folder or a shortcut to a folder. The list of supported colors is available in the folderColorPalette field of the About resource. If an unsupported color is specified, it will be changed to the closest color in the palette.</td>
</tr>
<tr>
    <td><CopyableCode code="fullFileExtension" /></td>
    <td><code>string</code></td>
    <td>Output only. The full file extension; extracted from the title. May contain multiple concatenated extensions, such as "tar.gz". Removing an extension from the title does not clear this field; however, changing the extension on the title does update this field. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="hasAugmentedPermissions" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="hasThumbnail" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.</td>
</tr>
<tr>
    <td><CopyableCode code="headRevisionId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the file's head revision. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="iconLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the file's icon.</td>
</tr>
<tr>
    <td><CopyableCode code="imageMediaMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata about image media. This will only be present for image types, and its contents will depend on what can be parsed from the image content.</td>
</tr>
<tr>
    <td><CopyableCode code="indexableText" /></td>
    <td><code>object</code></td>
    <td>Indexable text attributes for the file (can only be written)</td>
</tr>
<tr>
    <td><CopyableCode code="inheritedPermissionsDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether this file has inherited permissions disabled. Inherited permissions are enabled by default.</td>
</tr>
<tr>
    <td><CopyableCode code="isAppAuthorized" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file was created or opened by the requesting app.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of file. This is always `drive#file`. (default: drive#file)</td>
</tr>
<tr>
    <td><CopyableCode code="labelInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. An overview of the labels on the file.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A group of labels for the file.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifyingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifyingUserName" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the last user to modify this file.</td>
</tr>
<tr>
    <td><CopyableCode code="lastViewedByMeDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last time this file was viewed by the user (formatted RFC 3339 timestamp).</td>
</tr>
<tr>
    <td><CopyableCode code="linkShareMetadata" /></td>
    <td><code>object</code></td>
    <td>Contains details about the link URLs that clients are using to refer to this item.</td>
</tr>
<tr>
    <td><CopyableCode code="markedViewedByMeDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="md5Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. An MD5 checksum for the content of this file. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="mimeType" /></td>
    <td><code>string</code></td>
    <td>The MIME type of the file. This is only mutable on update when uploading new content. This field can be left blank, and the mimetype will be determined from the uploaded content's MIME type.</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedByMeDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last time this file was modified by the user (formatted RFC 3339 timestamp). Note that setting modifiedDate will also update the modifiedByMe date for the user which set the date.</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last time this file was modified by anyone (formatted RFC 3339 timestamp). This is only mutable on update when the setModifiedDate parameter is set.</td>
</tr>
<tr>
    <td><CopyableCode code="openWithLinks" /></td>
    <td><code>object</code></td>
    <td>Output only. A map of the id of each of the user's apps to a link to open this file with that app. Only populated when the drive.apps.readonly scope is used.</td>
</tr>
<tr>
    <td><CopyableCode code="originalFilename" /></td>
    <td><code>string</code></td>
    <td>The original filename of the uploaded content if available, or else the original value of the `title` field. This is only available for files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="ownedByMe" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file is owned by the current user. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="ownerNames" /></td>
    <td><code>array</code></td>
    <td>Output only. Name(s) of the owner(s) of this file. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="owners" /></td>
    <td><code>array</code></td>
    <td>Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="parents" /></td>
    <td><code>array</code></td>
    <td>The ID of the parent folder containing the file. A file can only have one parent folder; specifying multiple parents isn't supported. If not specified as part of an insert request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parent of the source file. Update requests must use the `addParents` and `removeParents` parameters to modify the parents list.</td>
</tr>
<tr>
    <td><CopyableCode code="permissionIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of permission IDs for users with access to this file.</td>
</tr>
<tr>
    <td><CopyableCode code="permissions" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of permissions for users with access to this file. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>array</code></td>
    <td>The list of properties.</td>
</tr>
<tr>
    <td><CopyableCode code="quotaBytesUsed" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of quota bytes used by this file.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceKey" /></td>
    <td><code>string</code></td>
    <td>Output only. A key needed to access the item via a shared link.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link back to this file.</td>
</tr>
<tr>
    <td><CopyableCode code="sha1Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="sha256Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="shareable" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: Use `capabilities/canShare` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="shared" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file has been shared. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="sharedWithMeDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>Time at which this file was shared with the user (formatted RFC 3339 timestamp).</td>
</tr>
<tr>
    <td><CopyableCode code="sharingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="shortcutDetails" /></td>
    <td><code>object</code></td>
    <td>Shortcut file details. Only populated for shortcut files, which have the mimeType field set to `application/vnd.google-apps.shortcut`. Can only be set on `files.insert` requests.</td>
</tr>
<tr>
    <td><CopyableCode code="spaces" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of spaces which contain the file. Supported values are `drive`, `appDataFolder` and `photos`.</td>
</tr>
<tr>
    <td><CopyableCode code="teamDriveId" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated: Use `driveId` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="thumbnail" /></td>
    <td><code>object</code></td>
    <td>A thumbnail for the file. This will only be used if a standard thumbnail cannot be generated.</td>
</tr>
<tr>
    <td><CopyableCode code="thumbnailLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Not intended for direct usage on web applications due to [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS), consider using a proxy server. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in `Files.thumbnailLink` must be fetched using a credentialed request.</td>
</tr>
<tr>
    <td><CopyableCode code="thumbnailVersion" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The thumbnail version for use in thumbnail cache invalidation.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>The title of this file. Note that for immutable items such as the top level folders of shared drives, My Drive root folder, and Application Data folder the title is constant.</td>
</tr>
<tr>
    <td><CopyableCode code="trashedDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time that the item was trashed (formatted RFC 3339 timestamp). Only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="trashingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="userPermission" /></td>
    <td><code>object</code></td>
    <td>A permission for a file. A permission grants a user, group, domain, or the world access to a file or a folder hierarchy. Some resource methods (such as `permissions.update`) require a `permissionId`. Use the `permissions.list` method to retrieve the ID for a file, folder, or shared drive. (id: Permission)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the requesting user.</td>
</tr>
<tr>
    <td><CopyableCode code="videoMediaMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata about video media. This will only be present for video types.</td>
</tr>
<tr>
    <td><CopyableCode code="webContentLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link for downloading the content of the file in a browser using cookie based authentication. In cases where the content is shared publicly, the content can be downloaded without any credentials.</td>
</tr>
<tr>
    <td><CopyableCode code="webViewLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link only available on public folders for viewing their static web assets (HTML, CSS, JS, etc) via Google Drive's Website Hosting.</td>
</tr>
<tr>
    <td><CopyableCode code="writersCanShare" /></td>
    <td><code>boolean</code></td>
    <td>Whether writers can share the document with other users. Not populated for items in shared drives.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-acknowledge_abuse"><code>acknowledge_abuse</code></a>, <a href="#parameter-include_labels"><code>include_labels</code></a>, <a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-projection"><code>projection</code></a>, <a href="#parameter-revision_id"><code>revision_id</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-update_viewed_date"><code>update_viewed_date</code></a></td>
    <td> Gets a file's metadata or content by ID. If you provide the URL parameter `alt=media`, then the response includes the file contents in the response body. Downloading content with `alt=media` only works if the file is stored in Drive. To download Google Docs, Sheets, and Slides use [`files.export`](https://developers.google.com/workspace/drive/api/reference/rest/v2/files/export) instead. For more information, see [Download & export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads).</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-corpora"><code>corpora</code></a>, <a href="#parameter-corpus"><code>corpus</code></a>, <a href="#parameter-drive_id"><code>drive_id</code></a>, <a href="#parameter-include_items_from_all_drives"><code>include_items_from_all_drives</code></a>, <a href="#parameter-include_labels"><code>include_labels</code></a>, <a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-include_team_drive_items"><code>include_team_drive_items</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-projection"><code>projection</code></a>, <a href="#parameter-q"><code>q</code></a>, <a href="#parameter-spaces"><code>spaces</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-team_drive_id"><code>team_drive_id</code></a></td>
    <td> Lists the user's files. For more information, see [Search for files and folders](https://developers.google.com/workspace/drive/api/guides/search-files). This method accepts the `q` parameter, which is a search query combining one or more search terms. This method returns *all* files by default, including trashed files. If you don't want trashed files to appear in the list, use the `trashed=false` query parameter to remove trashed files from the results.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td></td>
    <td><a href="#parameter-convert"><code>convert</code></a>, <a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-include_labels"><code>include_labels</code></a>, <a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-ocr"><code>ocr</code></a>, <a href="#parameter-ocr_language"><code>ocr_language</code></a>, <a href="#parameter-pinned"><code>pinned</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-timed_text_language"><code>timed_text_language</code></a>, <a href="#parameter-timed_text_track_name"><code>timed_text_track_name</code></a>, <a href="#parameter-use_content_as_indexable_text"><code>use_content_as_indexable_text</code></a>, <a href="#parameter-visibility"><code>visibility</code></a></td>
    <td> Inserts a new file. This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:*`*/*` Note: Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information on uploading files, see [Upload file data](https://developers.google.com/workspace/drive/api/guides/manage-uploads). Apps creating shortcuts with `files.insert` must specify the MIME type `application/vnd.google-apps.shortcut`. Apps should specify a file extension in the `title` property when inserting files with the API. For example, an operation to insert a JPEG file should specify something like `"title": "cat.jpg"` in the metadata. Subsequent `GET` requests include the read-only `fileExtension` property populated with the extension originally specified in the `title` property. When a Google Drive user requests to download a file, or when the file is downloaded through the sync client, Drive builds a full filename (with extension) based on the title. In cases where the extension is missing, Drive attempts to determine the extension based on the file's MIME type.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-add_parents"><code>add_parents</code></a>, <a href="#parameter-convert"><code>convert</code></a>, <a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-include_labels"><code>include_labels</code></a>, <a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-modified_date_behavior"><code>modified_date_behavior</code></a>, <a href="#parameter-new_revision"><code>new_revision</code></a>, <a href="#parameter-ocr"><code>ocr</code></a>, <a href="#parameter-ocr_language"><code>ocr_language</code></a>, <a href="#parameter-pinned"><code>pinned</code></a>, <a href="#parameter-remove_parents"><code>remove_parents</code></a>, <a href="#parameter-set_modified_date"><code>set_modified_date</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-timed_text_language"><code>timed_text_language</code></a>, <a href="#parameter-timed_text_track_name"><code>timed_text_track_name</code></a>, <a href="#parameter-update_viewed_date"><code>update_viewed_date</code></a>, <a href="#parameter-use_content_as_indexable_text"><code>use_content_as_indexable_text</code></a></td>
    <td>Updates a file's metadata and/or content. When calling this method, only populate fields in the request that you want to modify. When updating fields, some fields might change automatically, such as modifiedDate. This method supports patch semantics.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-add_parents"><code>add_parents</code></a>, <a href="#parameter-convert"><code>convert</code></a>, <a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-include_labels"><code>include_labels</code></a>, <a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-modified_date_behavior"><code>modified_date_behavior</code></a>, <a href="#parameter-new_revision"><code>new_revision</code></a>, <a href="#parameter-ocr"><code>ocr</code></a>, <a href="#parameter-ocr_language"><code>ocr_language</code></a>, <a href="#parameter-pinned"><code>pinned</code></a>, <a href="#parameter-remove_parents"><code>remove_parents</code></a>, <a href="#parameter-set_modified_date"><code>set_modified_date</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-timed_text_language"><code>timed_text_language</code></a>, <a href="#parameter-timed_text_track_name"><code>timed_text_track_name</code></a>, <a href="#parameter-update_viewed_date"><code>update_viewed_date</code></a>, <a href="#parameter-use_content_as_indexable_text"><code>use_content_as_indexable_text</code></a></td>
    <td> Updates a file's metadata, content, or both. When calling this method, only populate fields in the request that you want to modify. When updating fields, some fields might be changed automatically, such as `modifiedDate`. This method supports patch semantics. This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:* `*/*` (Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information, see [Google Workspace and Google Drive supported MIME types](https://developers.google.com/workspace/drive/api/guides/mime-types).) For more information on uploading files, see [Upload file data](https://developers.google.com/workspace/drive/api/guides/manage-uploads).</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a></td>
    <td>Permanently deletes a file owned by the user without moving it to the trash. If the file belongs to a shared drive, the user must be an `organizer` on the parent folder. If the target is a folder, all descendants owned by the user are also deleted.</td>
</tr>
<tr>
    <td><a href="#copy"><CopyableCode code="copy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a></td>
    <td><a href="#parameter-convert"><code>convert</code></a>, <a href="#parameter-enforceSingleParent"><code>enforceSingleParent</code></a>, <a href="#parameter-includeLabels"><code>includeLabels</code></a>, <a href="#parameter-includePermissionsForView"><code>includePermissionsForView</code></a>, <a href="#parameter-ocr"><code>ocr</code></a>, <a href="#parameter-ocrLanguage"><code>ocrLanguage</code></a>, <a href="#parameter-pinned"><code>pinned</code></a>, <a href="#parameter-supportsAllDrives"><code>supportsAllDrives</code></a>, <a href="#parameter-supportsTeamDrives"><code>supportsTeamDrives</code></a>, <a href="#parameter-timedTextLanguage"><code>timedTextLanguage</code></a>, <a href="#parameter-timedTextTrackName"><code>timedTextTrackName</code></a>, <a href="#parameter-visibility"><code>visibility</code></a></td>
    <td>Creates a copy of the specified file.</td>
</tr>
<tr>
    <td><a href="#empty_trash"><CopyableCode code="empty_trash" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td></td>
    <td><a href="#parameter-driveId"><code>driveId</code></a>, <a href="#parameter-enforceSingleParent"><code>enforceSingleParent</code></a></td>
    <td>Permanently deletes all of the user's trashed files.</td>
</tr>
<tr>
    <td><a href="#export"><CopyableCode code="export" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a>, <a href="#parameter-mimeType"><code>mimeType</code></a></td>
    <td></td>
    <td>Exports a Google Workspace document to the requested MIME type and returns exported byte content. Note that the exported content is limited to 10MB.</td>
</tr>
<tr>
    <td><a href="#generate_cse_token"><CopyableCode code="generate_cse_token" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td>Generates a CSE token which can be used to create or update CSE files.</td>
</tr>
<tr>
    <td><a href="#generate_ids"><CopyableCode code="generate_ids" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td></td>
    <td><a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-space"><code>space</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Generates a set of file IDs which can be provided in insert or copy requests.</td>
</tr>
<tr>
    <td><a href="#modify_labels"><CopyableCode code="modify_labels" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a></td>
    <td></td>
    <td>Modifies the set of labels applied to a file. Returns a list of the labels that were added or modified.</td>
</tr>
<tr>
    <td><a href="#touch"><CopyableCode code="touch" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a></td>
    <td><a href="#parameter-includeLabels"><code>includeLabels</code></a>, <a href="#parameter-includePermissionsForView"><code>includePermissionsForView</code></a>, <a href="#parameter-supportsAllDrives"><code>supportsAllDrives</code></a>, <a href="#parameter-supportsTeamDrives"><code>supportsTeamDrives</code></a></td>
    <td>Set the file's updated time to the current server time.</td>
</tr>
<tr>
    <td><a href="#trash"><CopyableCode code="trash" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a></td>
    <td><a href="#parameter-includeLabels"><code>includeLabels</code></a>, <a href="#parameter-includePermissionsForView"><code>includePermissionsForView</code></a>, <a href="#parameter-supportsAllDrives"><code>supportsAllDrives</code></a>, <a href="#parameter-supportsTeamDrives"><code>supportsTeamDrives</code></a></td>
    <td>Moves a file to the trash. The currently authenticated user must own the file or be at least a `fileOrganizer` on the parent for shared drive files.</td>
</tr>
<tr>
    <td><a href="#untrash"><CopyableCode code="untrash" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a></td>
    <td><a href="#parameter-includeLabels"><code>includeLabels</code></a>, <a href="#parameter-includePermissionsForView"><code>includePermissionsForView</code></a>, <a href="#parameter-supportsAllDrives"><code>supportsAllDrives</code></a>, <a href="#parameter-supportsTeamDrives"><code>supportsTeamDrives</code></a></td>
    <td>Restores a file from the trash. The currently authenticated user must own the file or be at least a `fileOrganizer` on the parent for shared drive files.</td>
</tr>
<tr>
    <td><a href="#watch"><CopyableCode code="watch" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a></td>
    <td><a href="#parameter-acknowledgeAbuse"><code>acknowledgeAbuse</code></a>, <a href="#parameter-includeLabels"><code>includeLabels</code></a>, <a href="#parameter-includePermissionsForView"><code>includePermissionsForView</code></a>, <a href="#parameter-projection"><code>projection</code></a>, <a href="#parameter-revisionId"><code>revisionId</code></a>, <a href="#parameter-supportsAllDrives"><code>supportsAllDrives</code></a>, <a href="#parameter-supportsTeamDrives"><code>supportsTeamDrives</code></a>, <a href="#parameter-updateViewedDate"><code>updateViewedDate</code></a></td>
    <td>Subscribes to changes to a file.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-fileId">
    <td><CopyableCode code="fileId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-file_id">
    <td><CopyableCode code="file_id" /></td>
    <td><code>string</code></td>
    <td> (wire: fileId)</td>
</tr>
<tr id="parameter-mimeType">
    <td><CopyableCode code="mimeType" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-acknowledgeAbuse">
    <td><CopyableCode code="acknowledgeAbuse" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-acknowledge_abuse">
    <td><CopyableCode code="acknowledge_abuse" /></td>
    <td><code>boolean</code></td>
    <td> (wire: acknowledgeAbuse)</td>
</tr>
<tr id="parameter-add_parents">
    <td><CopyableCode code="add_parents" /></td>
    <td><code>string</code></td>
    <td> (wire: addParents)</td>
</tr>
<tr id="parameter-convert">
    <td><CopyableCode code="convert" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-corpora">
    <td><CopyableCode code="corpora" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-corpus">
    <td><CopyableCode code="corpus" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-driveId">
    <td><CopyableCode code="driveId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-drive_id">
    <td><CopyableCode code="drive_id" /></td>
    <td><code>string</code></td>
    <td> (wire: driveId)</td>
</tr>
<tr id="parameter-enforceSingleParent">
    <td><CopyableCode code="enforceSingleParent" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-enforce_single_parent">
    <td><CopyableCode code="enforce_single_parent" /></td>
    <td><code>boolean</code></td>
    <td> (wire: enforceSingleParent)</td>
</tr>
<tr id="parameter-fileId">
    <td><CopyableCode code="fileId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-includeLabels">
    <td><CopyableCode code="includeLabels" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-includePermissionsForView">
    <td><CopyableCode code="includePermissionsForView" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-include_items_from_all_drives">
    <td><CopyableCode code="include_items_from_all_drives" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeItemsFromAllDrives)</td>
</tr>
<tr id="parameter-include_labels">
    <td><CopyableCode code="include_labels" /></td>
    <td><code>string</code></td>
    <td> (wire: includeLabels)</td>
</tr>
<tr id="parameter-include_permissions_for_view">
    <td><CopyableCode code="include_permissions_for_view" /></td>
    <td><code>string</code></td>
    <td> (wire: includePermissionsForView)</td>
</tr>
<tr id="parameter-include_team_drive_items">
    <td><CopyableCode code="include_team_drive_items" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeTeamDriveItems)</td>
</tr>
<tr id="parameter-maxResults">
    <td><CopyableCode code="maxResults" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-modified_date_behavior">
    <td><CopyableCode code="modified_date_behavior" /></td>
    <td><code>string</code></td>
    <td> (wire: modifiedDateBehavior)</td>
</tr>
<tr id="parameter-new_revision">
    <td><CopyableCode code="new_revision" /></td>
    <td><code>boolean</code></td>
    <td> (wire: newRevision)</td>
</tr>
<tr id="parameter-ocr">
    <td><CopyableCode code="ocr" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-ocrLanguage">
    <td><CopyableCode code="ocrLanguage" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ocr_language">
    <td><CopyableCode code="ocr_language" /></td>
    <td><code>string</code></td>
    <td> (wire: ocrLanguage)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-parent">
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-pinned">
    <td><CopyableCode code="pinned" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-projection">
    <td><CopyableCode code="projection" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-q">
    <td><CopyableCode code="q" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-remove_parents">
    <td><CopyableCode code="remove_parents" /></td>
    <td><code>string</code></td>
    <td> (wire: removeParents)</td>
</tr>
<tr id="parameter-revisionId">
    <td><CopyableCode code="revisionId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-revision_id">
    <td><CopyableCode code="revision_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionId)</td>
</tr>
<tr id="parameter-set_modified_date">
    <td><CopyableCode code="set_modified_date" /></td>
    <td><code>boolean</code></td>
    <td> (wire: setModifiedDate)</td>
</tr>
<tr id="parameter-space">
    <td><CopyableCode code="space" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-spaces">
    <td><CopyableCode code="spaces" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-supportsAllDrives">
    <td><CopyableCode code="supportsAllDrives" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-supportsTeamDrives">
    <td><CopyableCode code="supportsTeamDrives" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-supports_all_drives">
    <td><CopyableCode code="supports_all_drives" /></td>
    <td><code>boolean</code></td>
    <td> (wire: supportsAllDrives)</td>
</tr>
<tr id="parameter-supports_team_drives">
    <td><CopyableCode code="supports_team_drives" /></td>
    <td><code>boolean</code></td>
    <td> (wire: supportsTeamDrives)</td>
</tr>
<tr id="parameter-team_drive_id">
    <td><CopyableCode code="team_drive_id" /></td>
    <td><code>string</code></td>
    <td> (wire: teamDriveId)</td>
</tr>
<tr id="parameter-timedTextLanguage">
    <td><CopyableCode code="timedTextLanguage" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-timedTextTrackName">
    <td><CopyableCode code="timedTextTrackName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-timed_text_language">
    <td><CopyableCode code="timed_text_language" /></td>
    <td><code>string</code></td>
    <td> (wire: timedTextLanguage)</td>
</tr>
<tr id="parameter-timed_text_track_name">
    <td><CopyableCode code="timed_text_track_name" /></td>
    <td><code>string</code></td>
    <td> (wire: timedTextTrackName)</td>
</tr>
<tr id="parameter-type">
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-updateViewedDate">
    <td><CopyableCode code="updateViewedDate" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-update_viewed_date">
    <td><CopyableCode code="update_viewed_date" /></td>
    <td><code>boolean</code></td>
    <td> (wire: updateViewedDate)</td>
</tr>
<tr id="parameter-use_content_as_indexable_text">
    <td><CopyableCode code="use_content_as_indexable_text" /></td>
    <td><code>boolean</code></td>
    <td> (wire: useContentAsIndexableText)</td>
</tr>
<tr id="parameter-visibility">
    <td><CopyableCode code="visibility" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

 Gets a file's metadata or content by ID. If you provide the URL parameter `alt=media`, then the response includes the file contents in the response body. Downloading content with `alt=media` only works if the file is stored in Drive. To download Google Docs, Sheets, and Slides use [`files.export`](https://developers.google.com/workspace/drive/api/reference/rest/v2/files/export) instead. For more information, see [Download & export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads).

```sql
SELECT
id,
alternateLink,
appDataContents,
canComment,
canReadRevisions,
capabilities,
clientEncryptionDetails,
contentRestrictions,
copyRequiresWriterPermission,
copyable,
createdDate,
defaultOpenWithLink,
description,
downloadUrl,
driveId,
editable,
embedLink,
etag,
explicitlyTrashed,
exportLinks,
fileExtension,
fileSize,
folderColorRgb,
fullFileExtension,
hasAugmentedPermissions,
hasThumbnail,
headRevisionId,
iconLink,
imageMediaMetadata,
indexableText,
inheritedPermissionsDisabled,
isAppAuthorized,
kind,
labelInfo,
labels,
lastModifyingUser,
lastModifyingUserName,
lastViewedByMeDate,
linkShareMetadata,
markedViewedByMeDate,
md5Checksum,
mimeType,
modifiedByMeDate,
modifiedDate,
openWithLinks,
originalFilename,
ownedByMe,
ownerNames,
owners,
parents,
permissionIds,
permissions,
properties,
quotaBytesUsed,
resourceKey,
selfLink,
sha1Checksum,
sha256Checksum,
shareable,
shared,
sharedWithMeDate,
sharingUser,
shortcutDetails,
spaces,
teamDriveId,
thumbnail,
thumbnailLink,
thumbnailVersion,
title,
trashedDate,
trashingUser,
userPermission,
version,
videoMediaMetadata,
webContentLink,
webViewLink,
writersCanShare
FROM googleworkspace.drivev2.files
WHERE file_id = '{{ file_id }}' -- required
AND acknowledge_abuse = '{{ acknowledge_abuse }}'
AND include_labels = '{{ include_labels }}'
AND include_permissions_for_view = '{{ include_permissions_for_view }}'
AND projection = '{{ projection }}'
AND revision_id = '{{ revision_id }}'
AND supports_all_drives = '{{ supports_all_drives }}'
AND supports_team_drives = '{{ supports_team_drives }}'
AND update_viewed_date = '{{ update_viewed_date }}'
;
```
</TabItem>
<TabItem value="list">

 Lists the user's files. For more information, see [Search for files and folders](https://developers.google.com/workspace/drive/api/guides/search-files). This method accepts the `q` parameter, which is a search query combining one or more search terms. This method returns *all* files by default, including trashed files. If you don't want trashed files to appear in the list, use the `trashed=false` query parameter to remove trashed files from the results.

```sql
SELECT
id,
alternateLink,
appDataContents,
canComment,
canReadRevisions,
capabilities,
clientEncryptionDetails,
contentRestrictions,
copyRequiresWriterPermission,
copyable,
createdDate,
defaultOpenWithLink,
description,
downloadUrl,
driveId,
editable,
embedLink,
etag,
explicitlyTrashed,
exportLinks,
fileExtension,
fileSize,
folderColorRgb,
fullFileExtension,
hasAugmentedPermissions,
hasThumbnail,
headRevisionId,
iconLink,
imageMediaMetadata,
indexableText,
inheritedPermissionsDisabled,
isAppAuthorized,
kind,
labelInfo,
labels,
lastModifyingUser,
lastModifyingUserName,
lastViewedByMeDate,
linkShareMetadata,
markedViewedByMeDate,
md5Checksum,
mimeType,
modifiedByMeDate,
modifiedDate,
openWithLinks,
originalFilename,
ownedByMe,
ownerNames,
owners,
parents,
permissionIds,
permissions,
properties,
quotaBytesUsed,
resourceKey,
selfLink,
sha1Checksum,
sha256Checksum,
shareable,
shared,
sharedWithMeDate,
sharingUser,
shortcutDetails,
spaces,
teamDriveId,
thumbnail,
thumbnailLink,
thumbnailVersion,
title,
trashedDate,
trashingUser,
userPermission,
version,
videoMediaMetadata,
webContentLink,
webViewLink,
writersCanShare
FROM googleworkspace.drivev2.files
WHERE corpora = '{{ corpora }}'
AND corpus = '{{ corpus }}'
AND drive_id = '{{ drive_id }}'
AND include_items_from_all_drives = '{{ include_items_from_all_drives }}'
AND include_labels = '{{ include_labels }}'
AND include_permissions_for_view = '{{ include_permissions_for_view }}'
AND include_team_drive_items = '{{ include_team_drive_items }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND projection = '{{ projection }}'
AND q = '{{ q }}'
AND spaces = '{{ spaces }}'
AND supports_all_drives = '{{ supports_all_drives }}'
AND supports_team_drives = '{{ supports_team_drives }}'
AND team_drive_id = '{{ team_drive_id }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

 Inserts a new file. This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:*`*/*` Note: Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information on uploading files, see [Upload file data](https://developers.google.com/workspace/drive/api/guides/manage-uploads). Apps creating shortcuts with `files.insert` must specify the MIME type `application/vnd.google-apps.shortcut`. Apps should specify a file extension in the `title` property when inserting files with the API. For example, an operation to insert a JPEG file should specify something like `"title": "cat.jpg"` in the metadata. Subsequent `GET` requests include the read-only `fileExtension` property populated with the extension originally specified in the `title` property. When a Google Drive user requests to download a file, or when the file is downloaded through the sync client, Drive builds a full filename (with extension) based on the title. In cases where the extension is missing, Drive attempts to determine the extension based on the file's MIME type.

```sql
INSERT INTO googleworkspace.drivev2.files (
data__alternateLink,
data__appDataContents,
data__canComment,
data__canReadRevisions,
data__capabilities,
data__clientEncryptionDetails,
data__contentRestrictions,
data__copyRequiresWriterPermission,
data__copyable,
data__createdDate,
data__defaultOpenWithLink,
data__description,
data__downloadUrl,
data__driveId,
data__editable,
data__embedLink,
data__etag,
data__explicitlyTrashed,
data__fileExtension,
data__fileSize,
data__folderColorRgb,
data__fullFileExtension,
data__hasAugmentedPermissions,
data__hasThumbnail,
data__headRevisionId,
data__iconLink,
data__id,
data__imageMediaMetadata,
data__indexableText,
data__inheritedPermissionsDisabled,
data__isAppAuthorized,
data__kind,
data__labelInfo,
data__labels,
data__lastModifyingUser,
data__lastModifyingUserName,
data__lastViewedByMeDate,
data__linkShareMetadata,
data__markedViewedByMeDate,
data__md5Checksum,
data__mimeType,
data__modifiedByMeDate,
data__modifiedDate,
data__openWithLinks,
data__originalFilename,
data__ownedByMe,
data__ownerNames,
data__owners,
data__parents,
data__permissionIds,
data__permissions,
data__properties,
data__quotaBytesUsed,
data__resourceKey,
data__selfLink,
data__sha1Checksum,
data__sha256Checksum,
data__shareable,
data__shared,
data__sharedWithMeDate,
data__sharingUser,
data__shortcutDetails,
data__spaces,
data__teamDriveId,
data__thumbnail,
data__thumbnailLink,
data__thumbnailVersion,
data__title,
data__trashedDate,
data__trashingUser,
data__userPermission,
data__version,
data__videoMediaMetadata,
data__webContentLink,
data__webViewLink,
data__writersCanShare,
convert,
enforce_single_parent,
include_labels,
include_permissions_for_view,
ocr,
ocr_language,
pinned,
supports_all_drives,
supports_team_drives,
timed_text_language,
timed_text_track_name,
use_content_as_indexable_text,
visibility
)
SELECT 
'{{ alternateLink }}',
{{ appDataContents }},
{{ canComment }},
{{ canReadRevisions }},
'{{ capabilities }}',
'{{ clientEncryptionDetails }}',
'{{ contentRestrictions }}',
{{ copyRequiresWriterPermission }},
{{ copyable }},
'{{ createdDate }}',
'{{ defaultOpenWithLink }}',
'{{ description }}',
'{{ downloadUrl }}',
'{{ driveId }}',
{{ editable }},
'{{ embedLink }}',
'{{ etag }}',
{{ explicitlyTrashed }},
'{{ fileExtension }}',
'{{ fileSize }}',
'{{ folderColorRgb }}',
'{{ fullFileExtension }}',
{{ hasAugmentedPermissions }},
{{ hasThumbnail }},
'{{ headRevisionId }}',
'{{ iconLink }}',
'{{ id }}',
'{{ imageMediaMetadata }}',
'{{ indexableText }}',
{{ inheritedPermissionsDisabled }},
{{ isAppAuthorized }},
'{{ kind }}',
'{{ labelInfo }}',
'{{ labels }}',
'{{ lastModifyingUser }}',
'{{ lastModifyingUserName }}',
'{{ lastViewedByMeDate }}',
'{{ linkShareMetadata }}',
'{{ markedViewedByMeDate }}',
'{{ md5Checksum }}',
'{{ mimeType }}',
'{{ modifiedByMeDate }}',
'{{ modifiedDate }}',
'{{ openWithLinks }}',
'{{ originalFilename }}',
{{ ownedByMe }},
'{{ ownerNames }}',
'{{ owners }}',
'{{ parents }}',
'{{ permissionIds }}',
'{{ permissions }}',
'{{ properties }}',
'{{ quotaBytesUsed }}',
'{{ resourceKey }}',
'{{ selfLink }}',
'{{ sha1Checksum }}',
'{{ sha256Checksum }}',
{{ shareable }},
{{ shared }},
'{{ sharedWithMeDate }}',
'{{ sharingUser }}',
'{{ shortcutDetails }}',
'{{ spaces }}',
'{{ teamDriveId }}',
'{{ thumbnail }}',
'{{ thumbnailLink }}',
'{{ thumbnailVersion }}',
'{{ title }}',
'{{ trashedDate }}',
'{{ trashingUser }}',
'{{ userPermission }}',
'{{ version }}',
'{{ videoMediaMetadata }}',
'{{ webContentLink }}',
'{{ webViewLink }}',
{{ writersCanShare }},
'{{ convert }}',
'{{ enforce_single_parent }}',
'{{ include_labels }}',
'{{ include_permissions_for_view }}',
'{{ ocr }}',
'{{ ocr_language }}',
'{{ pinned }}',
'{{ supports_all_drives }}',
'{{ supports_team_drives }}',
'{{ timed_text_language }}',
'{{ timed_text_track_name }}',
'{{ use_content_as_indexable_text }}',
'{{ visibility }}'
RETURNING
id,
alternateLink,
appDataContents,
canComment,
canReadRevisions,
capabilities,
clientEncryptionDetails,
contentRestrictions,
copyRequiresWriterPermission,
copyable,
createdDate,
defaultOpenWithLink,
description,
downloadUrl,
driveId,
editable,
embedLink,
etag,
explicitlyTrashed,
exportLinks,
fileExtension,
fileSize,
folderColorRgb,
fullFileExtension,
hasAugmentedPermissions,
hasThumbnail,
headRevisionId,
iconLink,
imageMediaMetadata,
indexableText,
inheritedPermissionsDisabled,
isAppAuthorized,
kind,
labelInfo,
labels,
lastModifyingUser,
lastModifyingUserName,
lastViewedByMeDate,
linkShareMetadata,
markedViewedByMeDate,
md5Checksum,
mimeType,
modifiedByMeDate,
modifiedDate,
openWithLinks,
originalFilename,
ownedByMe,
ownerNames,
owners,
parents,
permissionIds,
permissions,
properties,
quotaBytesUsed,
resourceKey,
selfLink,
sha1Checksum,
sha256Checksum,
shareable,
shared,
sharedWithMeDate,
sharingUser,
shortcutDetails,
spaces,
teamDriveId,
thumbnail,
thumbnailLink,
thumbnailVersion,
title,
trashedDate,
trashingUser,
userPermission,
version,
videoMediaMetadata,
webContentLink,
webViewLink,
writersCanShare
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: files
  props:
    - name: alternateLink
      value: "{{ alternateLink }}"
      description: |
        Output only. A link for opening the file in a relevant Google editor or viewer.
    - name: appDataContents
      value: {{ appDataContents }}
      description: |
        Output only. Whether this file is in the Application Data folder.
    - name: canComment
      value: {{ canComment }}
      description: |
        Output only. Deprecated: Use \`capabilities/canComment\` instead.
    - name: canReadRevisions
      value: {{ canReadRevisions }}
      description: |
        Output only. Deprecated: Use \`capabilities/canReadRevisions\` instead.
    - name: capabilities
      description: |
        Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take.
      value:
        canAcceptOwnership: {{ canAcceptOwnership }}
        canAddChildren: {{ canAddChildren }}
        canAddFolderFromAnotherDrive: {{ canAddFolderFromAnotherDrive }}
        canAddMyDriveParent: {{ canAddMyDriveParent }}
        canChangeCopyRequiresWriterPermission: {{ canChangeCopyRequiresWriterPermission }}
        canChangeRestrictedDownload: {{ canChangeRestrictedDownload }}
        canChangeSecurityUpdateEnabled: {{ canChangeSecurityUpdateEnabled }}
        canComment: {{ canComment }}
        canCopy: {{ canCopy }}
        canDelete: {{ canDelete }}
        canDeleteChildren: {{ canDeleteChildren }}
        canDisableInheritedPermissions: {{ canDisableInheritedPermissions }}
        canDownload: {{ canDownload }}
        canEdit: {{ canEdit }}
        canEnableInheritedPermissions: {{ canEnableInheritedPermissions }}
        canListChildren: {{ canListChildren }}
        canModifyContent: {{ canModifyContent }}
        canModifyContentRestriction: {{ canModifyContentRestriction }}
        canModifyEditorContentRestriction: {{ canModifyEditorContentRestriction }}
        canModifyLabels: {{ canModifyLabels }}
        canModifyOwnerContentRestriction: {{ canModifyOwnerContentRestriction }}
        canMoveChildrenOutOfDrive: {{ canMoveChildrenOutOfDrive }}
        canMoveChildrenOutOfTeamDrive: {{ canMoveChildrenOutOfTeamDrive }}
        canMoveChildrenWithinDrive: {{ canMoveChildrenWithinDrive }}
        canMoveChildrenWithinTeamDrive: {{ canMoveChildrenWithinTeamDrive }}
        canMoveItemIntoTeamDrive: {{ canMoveItemIntoTeamDrive }}
        canMoveItemOutOfDrive: {{ canMoveItemOutOfDrive }}
        canMoveItemOutOfTeamDrive: {{ canMoveItemOutOfTeamDrive }}
        canMoveItemWithinDrive: {{ canMoveItemWithinDrive }}
        canMoveItemWithinTeamDrive: {{ canMoveItemWithinTeamDrive }}
        canMoveTeamDriveItem: {{ canMoveTeamDriveItem }}
        canReadDrive: {{ canReadDrive }}
        canReadLabels: {{ canReadLabels }}
        canReadRevisions: {{ canReadRevisions }}
        canReadTeamDrive: {{ canReadTeamDrive }}
        canRemoveChildren: {{ canRemoveChildren }}
        canRemoveContentRestriction: {{ canRemoveContentRestriction }}
        canRemoveMyDriveParent: {{ canRemoveMyDriveParent }}
        canRename: {{ canRename }}
        canShare: {{ canShare }}
        canTrash: {{ canTrash }}
        canTrashChildren: {{ canTrashChildren }}
        canUntrash: {{ canUntrash }}
    - name: clientEncryptionDetails
      description: |
        Client Side Encryption related details. Contains details about the encryption state of the file and details regarding the encryption mechanism that clients need to use when decrypting the contents of this item. This will only be present on files and not on folders or shortcuts.
      value:
        decryptionMetadata:
          aes256GcmChunkSize: "{{ aes256GcmChunkSize }}"
          encryptionResourceKeyHash: "{{ encryptionResourceKeyHash }}"
          jwt: "{{ jwt }}"
          kaclsId: "{{ kaclsId }}"
          kaclsName: "{{ kaclsName }}"
          keyFormat: "{{ keyFormat }}"
          wrappedKey: "{{ wrappedKey }}"
        encryptionState: "{{ encryptionState }}"
    - name: contentRestrictions
      description: |
        Restrictions for accessing the content of the file. Only populated if such a restriction exists.
      value:
        - ownerRestricted: {{ ownerRestricted }}
          readOnly: {{ readOnly }}
          reason: "{{ reason }}"
          restrictingUser:
            displayName: "{{ displayName }}"
            emailAddress: "{{ emailAddress }}"
            isAuthenticatedUser: {{ isAuthenticatedUser }}
            kind: "{{ kind }}"
            permissionId: "{{ permissionId }}"
            picture:
              url: "{{ url }}"
          restrictionDate: "{{ restrictionDate }}"
          systemRestricted: {{ systemRestricted }}
          type: "{{ type }}"
    - name: copyRequiresWriterPermission
      value: {{ copyRequiresWriterPermission }}
      description: |
        Whether the options to copy, print, or download this file, should be disabled for readers and commenters.
    - name: copyable
      value: {{ copyable }}
      description: |
        Output only. Deprecated: Use \`capabilities/canCopy\` instead.
    - name: createdDate
      value: "{{ createdDate }}"
      description: |
        Create time for this file (formatted RFC 3339 timestamp).
    - name: defaultOpenWithLink
      value: "{{ defaultOpenWithLink }}"
      description: |
        Output only. A link to open this file with the user's default app for this file. Only populated when the drive.apps.readonly scope is used.
    - name: description
      value: "{{ description }}"
      description: |
        A short description of the file.
    - name: downloadUrl
      value: "{{ downloadUrl }}"
      description: |
        Output only. Short lived download URL for the file. This field is only populated for files with content stored in Google Drive; it is not populated for Google Docs or shortcut files.
    - name: driveId
      value: "{{ driveId }}"
      description: |
        Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.
    - name: editable
      value: {{ editable }}
      description: |
        Output only. Deprecated: Use \`capabilities/canEdit\` instead.
    - name: embedLink
      value: "{{ embedLink }}"
      description: |
        Output only. A link for embedding the file.
    - name: etag
      value: "{{ etag }}"
      description: |
        Output only. ETag of the file.
    - name: explicitlyTrashed
      value: {{ explicitlyTrashed }}
      description: |
        Output only. Whether this file has been explicitly trashed, as opposed to recursively trashed.
    - name: fileExtension
      value: "{{ fileExtension }}"
      description: |
        Output only. The final component of \`fullFileExtension\` with trailing text that does not appear to be part of the extension removed. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.
    - name: fileSize
      value: "{{ fileSize }}"
      description: |
        Output only. Size in bytes of blobs and first party editor files. Won't be populated for files that have no size, like shortcuts and folders.
    - name: folderColorRgb
      value: "{{ folderColorRgb }}"
      description: |
        Folder color as an RGB hex string if the file is a folder or a shortcut to a folder. The list of supported colors is available in the folderColorPalette field of the About resource. If an unsupported color is specified, it will be changed to the closest color in the palette.
    - name: fullFileExtension
      value: "{{ fullFileExtension }}"
      description: |
        Output only. The full file extension; extracted from the title. May contain multiple concatenated extensions, such as "tar.gz". Removing an extension from the title does not clear this field; however, changing the extension on the title does update this field. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.
    - name: hasAugmentedPermissions
      value: {{ hasAugmentedPermissions }}
      description: |
        Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.
    - name: hasThumbnail
      value: {{ hasThumbnail }}
      description: |
        Output only. Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.
    - name: headRevisionId
      value: "{{ headRevisionId }}"
      description: |
        Output only. The ID of the file's head revision. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.
    - name: iconLink
      value: "{{ iconLink }}"
      description: |
        Output only. A link to the file's icon.
    - name: id
      value: "{{ id }}"
      description: |
        The ID of the file.
    - name: imageMediaMetadata
      description: |
        Output only. Metadata about image media. This will only be present for image types, and its contents will depend on what can be parsed from the image content.
      value:
        aperture: {{ aperture }}
        cameraMake: "{{ cameraMake }}"
        cameraModel: "{{ cameraModel }}"
        colorSpace: "{{ colorSpace }}"
        date: "{{ date }}"
        exposureBias: {{ exposureBias }}
        exposureMode: "{{ exposureMode }}"
        exposureTime: {{ exposureTime }}
        flashUsed: {{ flashUsed }}
        focalLength: {{ focalLength }}
        height: {{ height }}
        isoSpeed: {{ isoSpeed }}
        lens: "{{ lens }}"
        location:
          altitude: {{ altitude }}
          latitude: {{ latitude }}
          longitude: {{ longitude }}
        maxApertureValue: {{ maxApertureValue }}
        meteringMode: "{{ meteringMode }}"
        rotation: {{ rotation }}
        sensor: "{{ sensor }}"
        subjectDistance: {{ subjectDistance }}
        whiteBalance: "{{ whiteBalance }}"
        width: {{ width }}
    - name: indexableText
      description: |
        Indexable text attributes for the file (can only be written)
      value:
        text: "{{ text }}"
    - name: inheritedPermissionsDisabled
      value: {{ inheritedPermissionsDisabled }}
      description: |
        Whether this file has inherited permissions disabled. Inherited permissions are enabled by default.
    - name: isAppAuthorized
      value: {{ isAppAuthorized }}
      description: |
        Output only. Whether the file was created or opened by the requesting app.
    - name: kind
      value: "{{ kind }}"
      description: |
        Output only. The type of file. This is always \`drive#file\`.
      default: drive#file
    - name: labelInfo
      description: |
        Output only. An overview of the labels on the file.
      value:
        labels:
          - fields: "{{ fields }}"
            id: "{{ id }}"
            kind: "{{ kind }}"
            revisionId: "{{ revisionId }}"
    - name: labels
      description: |
        A group of labels for the file.
      value:
        hidden: {{ hidden }}
        modified: {{ modified }}
        restricted: {{ restricted }}
        starred: {{ starred }}
        trashed: {{ trashed }}
        viewed: {{ viewed }}
    - name: lastModifyingUser
      description: |
        Information about a Drive user.
      value:
        displayName: "{{ displayName }}"
        emailAddress: "{{ emailAddress }}"
        isAuthenticatedUser: {{ isAuthenticatedUser }}
        kind: "{{ kind }}"
        permissionId: "{{ permissionId }}"
        picture:
          url: "{{ url }}"
    - name: lastModifyingUserName
      value: "{{ lastModifyingUserName }}"
      description: |
        Output only. Name of the last user to modify this file.
    - name: lastViewedByMeDate
      value: "{{ lastViewedByMeDate }}"
      description: |
        Last time this file was viewed by the user (formatted RFC 3339 timestamp).
    - name: linkShareMetadata
      description: |
        Contains details about the link URLs that clients are using to refer to this item.
      value:
        securityUpdateEligible: {{ securityUpdateEligible }}
        securityUpdateEnabled: {{ securityUpdateEnabled }}
    - name: markedViewedByMeDate
      value: "{{ markedViewedByMeDate }}"
      description: |
        Deprecated.
    - name: md5Checksum
      value: "{{ md5Checksum }}"
      description: |
        Output only. An MD5 checksum for the content of this file. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.
    - name: mimeType
      value: "{{ mimeType }}"
      description: |
        The MIME type of the file. This is only mutable on update when uploading new content. This field can be left blank, and the mimetype will be determined from the uploaded content's MIME type.
    - name: modifiedByMeDate
      value: "{{ modifiedByMeDate }}"
      description: |
        Last time this file was modified by the user (formatted RFC 3339 timestamp). Note that setting modifiedDate will also update the modifiedByMe date for the user which set the date.
    - name: modifiedDate
      value: "{{ modifiedDate }}"
      description: |
        Last time this file was modified by anyone (formatted RFC 3339 timestamp). This is only mutable on update when the setModifiedDate parameter is set.
    - name: openWithLinks
      value: "{{ openWithLinks }}"
      description: |
        Output only. A map of the id of each of the user's apps to a link to open this file with that app. Only populated when the drive.apps.readonly scope is used.
    - name: originalFilename
      value: "{{ originalFilename }}"
      description: |
        The original filename of the uploaded content if available, or else the original value of the \`title\` field. This is only available for files with binary content in Google Drive.
    - name: ownedByMe
      value: {{ ownedByMe }}
      description: |
        Output only. Whether the file is owned by the current user. Not populated for items in shared drives.
    - name: ownerNames
      value:
        - "{{ ownerNames }}"
      description: |
        Output only. Name(s) of the owner(s) of this file. Not populated for items in shared drives.
    - name: owners
      description: |
        Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.
      value:
        - displayName: "{{ displayName }}"
          emailAddress: "{{ emailAddress }}"
          isAuthenticatedUser: {{ isAuthenticatedUser }}
          kind: "{{ kind }}"
          permissionId: "{{ permissionId }}"
          picture:
            url: "{{ url }}"
    - name: parents
      description: |
        The ID of the parent folder containing the file. A file can only have one parent folder; specifying multiple parents isn't supported. If not specified as part of an insert request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parent of the source file. Update requests must use the \`addParents\` and \`removeParents\` parameters to modify the parents list.
      value:
        - id: "{{ id }}"
          isRoot: {{ isRoot }}
          kind: "{{ kind }}"
          parentLink: "{{ parentLink }}"
          selfLink: "{{ selfLink }}"
    - name: permissionIds
      value:
        - "{{ permissionIds }}"
      description: |
        Output only. List of permission IDs for users with access to this file.
    - name: permissions
      description: |
        Output only. The list of permissions for users with access to this file. Not populated for items in shared drives.
      value:
        - additionalRoles: "{{ additionalRoles }}"
          authKey: "{{ authKey }}"
          deleted: {{ deleted }}
          domain: "{{ domain }}"
          emailAddress: "{{ emailAddress }}"
          etag: "{{ etag }}"
          expirationDate: "{{ expirationDate }}"
          id: "{{ id }}"
          inheritedPermissionsDisabled: {{ inheritedPermissionsDisabled }}
          kind: "{{ kind }}"
          name: "{{ name }}"
          pendingOwner: {{ pendingOwner }}
          permissionDetails: "{{ permissionDetails }}"
          photoLink: "{{ photoLink }}"
          role: "{{ role }}"
          selfLink: "{{ selfLink }}"
          teamDrivePermissionDetails: "{{ teamDrivePermissionDetails }}"
          type: "{{ type }}"
          value: "{{ value }}"
          view: "{{ view }}"
          withLink: {{ withLink }}
    - name: properties
      description: |
        The list of properties.
      value:
        - etag: "{{ etag }}"
          key: "{{ key }}"
          kind: "{{ kind }}"
          selfLink: "{{ selfLink }}"
          value: "{{ value }}"
          visibility: "{{ visibility }}"
    - name: quotaBytesUsed
      value: "{{ quotaBytesUsed }}"
      description: |
        Output only. The number of quota bytes used by this file.
    - name: resourceKey
      value: "{{ resourceKey }}"
      description: |
        Output only. A key needed to access the item via a shared link.
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        Output only. A link back to this file.
    - name: sha1Checksum
      value: "{{ sha1Checksum }}"
      description: |
        Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.
    - name: sha256Checksum
      value: "{{ sha256Checksum }}"
      description: |
        Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.
    - name: shareable
      value: {{ shareable }}
      description: |
        Output only. Deprecated: Use \`capabilities/canShare\` instead.
    - name: shared
      value: {{ shared }}
      description: |
        Output only. Whether the file has been shared. Not populated for items in shared drives.
    - name: sharedWithMeDate
      value: "{{ sharedWithMeDate }}"
      description: |
        Time at which this file was shared with the user (formatted RFC 3339 timestamp).
    - name: sharingUser
      description: |
        Information about a Drive user.
      value:
        displayName: "{{ displayName }}"
        emailAddress: "{{ emailAddress }}"
        isAuthenticatedUser: {{ isAuthenticatedUser }}
        kind: "{{ kind }}"
        permissionId: "{{ permissionId }}"
        picture:
          url: "{{ url }}"
    - name: shortcutDetails
      description: |
        Shortcut file details. Only populated for shortcut files, which have the mimeType field set to \`application/vnd.google-apps.shortcut\`. Can only be set on \`files.insert\` requests.
      value:
        targetId: "{{ targetId }}"
        targetMimeType: "{{ targetMimeType }}"
        targetResourceKey: "{{ targetResourceKey }}"
    - name: spaces
      value:
        - "{{ spaces }}"
      description: |
        Output only. The list of spaces which contain the file. Supported values are \`drive\`, \`appDataFolder\` and \`photos\`.
    - name: teamDriveId
      value: "{{ teamDriveId }}"
      description: |
        Output only. Deprecated: Use \`driveId\` instead.
    - name: thumbnail
      description: |
        A thumbnail for the file. This will only be used if a standard thumbnail cannot be generated.
      value:
        image: "{{ image }}"
        mimeType: "{{ mimeType }}"
    - name: thumbnailLink
      value: "{{ thumbnailLink }}"
      description: |
        Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Not intended for direct usage on web applications due to [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS), consider using a proxy server. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in \`Files.thumbnailLink\` must be fetched using a credentialed request.
    - name: thumbnailVersion
      value: "{{ thumbnailVersion }}"
      description: |
        Output only. The thumbnail version for use in thumbnail cache invalidation.
    - name: title
      value: "{{ title }}"
      description: |
        The title of this file. Note that for immutable items such as the top level folders of shared drives, My Drive root folder, and Application Data folder the title is constant.
    - name: trashedDate
      value: "{{ trashedDate }}"
      description: |
        The time that the item was trashed (formatted RFC 3339 timestamp). Only populated for items in shared drives.
    - name: trashingUser
      description: |
        Information about a Drive user.
      value:
        displayName: "{{ displayName }}"
        emailAddress: "{{ emailAddress }}"
        isAuthenticatedUser: {{ isAuthenticatedUser }}
        kind: "{{ kind }}"
        permissionId: "{{ permissionId }}"
        picture:
          url: "{{ url }}"
    - name: userPermission
      description: |
        A permission for a file. A permission grants a user, group, domain, or the world access to a file or a folder hierarchy. Some resource methods (such as \`permissions.update\`) require a \`permissionId\`. Use the \`permissions.list\` method to retrieve the ID for a file, folder, or shared drive.
      value:
        additionalRoles:
          - "{{ additionalRoles }}"
        authKey: "{{ authKey }}"
        deleted: {{ deleted }}
        domain: "{{ domain }}"
        emailAddress: "{{ emailAddress }}"
        etag: "{{ etag }}"
        expirationDate: "{{ expirationDate }}"
        id: "{{ id }}"
        inheritedPermissionsDisabled: {{ inheritedPermissionsDisabled }}
        kind: "{{ kind }}"
        name: "{{ name }}"
        pendingOwner: {{ pendingOwner }}
        permissionDetails:
          - additionalRoles: "{{ additionalRoles }}"
            inherited: {{ inherited }}
            inheritedFrom: "{{ inheritedFrom }}"
            permissionType: "{{ permissionType }}"
            role: "{{ role }}"
        photoLink: "{{ photoLink }}"
        role: "{{ role }}"
        selfLink: "{{ selfLink }}"
        teamDrivePermissionDetails:
          - additionalRoles: "{{ additionalRoles }}"
            inherited: {{ inherited }}
            inheritedFrom: "{{ inheritedFrom }}"
            role: "{{ role }}"
            teamDrivePermissionType: "{{ teamDrivePermissionType }}"
        type: "{{ type }}"
        value: "{{ value }}"
        view: "{{ view }}"
        withLink: {{ withLink }}
    - name: version
      value: "{{ version }}"
      description: |
        Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the requesting user.
    - name: videoMediaMetadata
      description: |
        Output only. Metadata about video media. This will only be present for video types.
      value:
        durationMillis: "{{ durationMillis }}"
        height: {{ height }}
        width: {{ width }}
    - name: webContentLink
      value: "{{ webContentLink }}"
      description: |
        Output only. A link for downloading the content of the file in a browser using cookie based authentication. In cases where the content is shared publicly, the content can be downloaded without any credentials.
    - name: webViewLink
      value: "{{ webViewLink }}"
      description: |
        Output only. A link only available on public folders for viewing their static web assets (HTML, CSS, JS, etc) via Google Drive's Website Hosting.
    - name: writersCanShare
      value: {{ writersCanShare }}
      description: |
        Whether writers can share the document with other users. Not populated for items in shared drives.
    - name: convert
      value: {{ convert }}
    - name: enforce_single_parent
      value: {{ enforce_single_parent }}
    - name: include_labels
      value: "{{ include_labels }}"
    - name: include_permissions_for_view
      value: "{{ include_permissions_for_view }}"
    - name: ocr
      value: {{ ocr }}
    - name: ocr_language
      value: "{{ ocr_language }}"
    - name: pinned
      value: {{ pinned }}
    - name: supports_all_drives
      value: {{ supports_all_drives }}
    - name: supports_team_drives
      value: {{ supports_team_drives }}
    - name: timed_text_language
      value: "{{ timed_text_language }}"
    - name: timed_text_track_name
      value: "{{ timed_text_track_name }}"
    - name: use_content_as_indexable_text
      value: {{ use_content_as_indexable_text }}
    - name: visibility
      value: "{{ visibility }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a file's metadata and/or content. When calling this method, only populate fields in the request that you want to modify. When updating fields, some fields might change automatically, such as modifiedDate. This method supports patch semantics.

```sql
UPDATE googleworkspace.drivev2.files
SET 
data__alternateLink = '{{ alternateLink }}',
data__appDataContents = {{ appDataContents }},
data__canComment = {{ canComment }},
data__canReadRevisions = {{ canReadRevisions }},
data__capabilities = '{{ capabilities }}',
data__clientEncryptionDetails = '{{ clientEncryptionDetails }}',
data__contentRestrictions = '{{ contentRestrictions }}',
data__copyRequiresWriterPermission = {{ copyRequiresWriterPermission }},
data__copyable = {{ copyable }},
data__createdDate = '{{ createdDate }}',
data__defaultOpenWithLink = '{{ defaultOpenWithLink }}',
data__description = '{{ description }}',
data__downloadUrl = '{{ downloadUrl }}',
data__driveId = '{{ driveId }}',
data__editable = {{ editable }},
data__embedLink = '{{ embedLink }}',
data__etag = '{{ etag }}',
data__explicitlyTrashed = {{ explicitlyTrashed }},
data__fileExtension = '{{ fileExtension }}',
data__fileSize = '{{ fileSize }}',
data__folderColorRgb = '{{ folderColorRgb }}',
data__fullFileExtension = '{{ fullFileExtension }}',
data__hasAugmentedPermissions = {{ hasAugmentedPermissions }},
data__hasThumbnail = {{ hasThumbnail }},
data__headRevisionId = '{{ headRevisionId }}',
data__iconLink = '{{ iconLink }}',
data__id = '{{ id }}',
data__imageMediaMetadata = '{{ imageMediaMetadata }}',
data__indexableText = '{{ indexableText }}',
data__inheritedPermissionsDisabled = {{ inheritedPermissionsDisabled }},
data__isAppAuthorized = {{ isAppAuthorized }},
data__kind = '{{ kind }}',
data__labelInfo = '{{ labelInfo }}',
data__labels = '{{ labels }}',
data__lastModifyingUser = '{{ lastModifyingUser }}',
data__lastModifyingUserName = '{{ lastModifyingUserName }}',
data__lastViewedByMeDate = '{{ lastViewedByMeDate }}',
data__linkShareMetadata = '{{ linkShareMetadata }}',
data__markedViewedByMeDate = '{{ markedViewedByMeDate }}',
data__md5Checksum = '{{ md5Checksum }}',
data__mimeType = '{{ mimeType }}',
data__modifiedByMeDate = '{{ modifiedByMeDate }}',
data__modifiedDate = '{{ modifiedDate }}',
data__openWithLinks = '{{ openWithLinks }}',
data__originalFilename = '{{ originalFilename }}',
data__ownedByMe = {{ ownedByMe }},
data__ownerNames = '{{ ownerNames }}',
data__owners = '{{ owners }}',
data__parents = '{{ parents }}',
data__permissionIds = '{{ permissionIds }}',
data__permissions = '{{ permissions }}',
data__properties = '{{ properties }}',
data__quotaBytesUsed = '{{ quotaBytesUsed }}',
data__resourceKey = '{{ resourceKey }}',
data__selfLink = '{{ selfLink }}',
data__sha1Checksum = '{{ sha1Checksum }}',
data__sha256Checksum = '{{ sha256Checksum }}',
data__shareable = {{ shareable }},
data__shared = {{ shared }},
data__sharedWithMeDate = '{{ sharedWithMeDate }}',
data__sharingUser = '{{ sharingUser }}',
data__shortcutDetails = '{{ shortcutDetails }}',
data__spaces = '{{ spaces }}',
data__teamDriveId = '{{ teamDriveId }}',
data__thumbnail = '{{ thumbnail }}',
data__thumbnailLink = '{{ thumbnailLink }}',
data__thumbnailVersion = '{{ thumbnailVersion }}',
data__title = '{{ title }}',
data__trashedDate = '{{ trashedDate }}',
data__trashingUser = '{{ trashingUser }}',
data__userPermission = '{{ userPermission }}',
data__version = '{{ version }}',
data__videoMediaMetadata = '{{ videoMediaMetadata }}',
data__webContentLink = '{{ webContentLink }}',
data__webViewLink = '{{ webViewLink }}',
data__writersCanShare = {{ writersCanShare }}
WHERE 
file_id = '{{ file_id }}' --required
AND add_parents = '{{ add_parents}}'
AND convert = {{ convert}}
AND enforce_single_parent = {{ enforce_single_parent}}
AND include_labels = '{{ include_labels}}'
AND include_permissions_for_view = '{{ include_permissions_for_view}}'
AND modified_date_behavior = '{{ modified_date_behavior}}'
AND new_revision = {{ new_revision}}
AND ocr = {{ ocr}}
AND ocr_language = '{{ ocr_language}}'
AND pinned = {{ pinned}}
AND remove_parents = '{{ remove_parents}}'
AND set_modified_date = {{ set_modified_date}}
AND supports_all_drives = {{ supports_all_drives}}
AND supports_team_drives = {{ supports_team_drives}}
AND timed_text_language = '{{ timed_text_language}}'
AND timed_text_track_name = '{{ timed_text_track_name}}'
AND update_viewed_date = {{ update_viewed_date}}
AND use_content_as_indexable_text = {{ use_content_as_indexable_text}}
RETURNING
id,
alternateLink,
appDataContents,
canComment,
canReadRevisions,
capabilities,
clientEncryptionDetails,
contentRestrictions,
copyRequiresWriterPermission,
copyable,
createdDate,
defaultOpenWithLink,
description,
downloadUrl,
driveId,
editable,
embedLink,
etag,
explicitlyTrashed,
exportLinks,
fileExtension,
fileSize,
folderColorRgb,
fullFileExtension,
hasAugmentedPermissions,
hasThumbnail,
headRevisionId,
iconLink,
imageMediaMetadata,
indexableText,
inheritedPermissionsDisabled,
isAppAuthorized,
kind,
labelInfo,
labels,
lastModifyingUser,
lastModifyingUserName,
lastViewedByMeDate,
linkShareMetadata,
markedViewedByMeDate,
md5Checksum,
mimeType,
modifiedByMeDate,
modifiedDate,
openWithLinks,
originalFilename,
ownedByMe,
ownerNames,
owners,
parents,
permissionIds,
permissions,
properties,
quotaBytesUsed,
resourceKey,
selfLink,
sha1Checksum,
sha256Checksum,
shareable,
shared,
sharedWithMeDate,
sharingUser,
shortcutDetails,
spaces,
teamDriveId,
thumbnail,
thumbnailLink,
thumbnailVersion,
title,
trashedDate,
trashingUser,
userPermission,
version,
videoMediaMetadata,
webContentLink,
webViewLink,
writersCanShare;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

 Updates a file's metadata, content, or both. When calling this method, only populate fields in the request that you want to modify. When updating fields, some fields might be changed automatically, such as `modifiedDate`. This method supports patch semantics. This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:* `*/*` (Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information, see [Google Workspace and Google Drive supported MIME types](https://developers.google.com/workspace/drive/api/guides/mime-types).) For more information on uploading files, see [Upload file data](https://developers.google.com/workspace/drive/api/guides/manage-uploads).

```sql
REPLACE googleworkspace.drivev2.files
SET 
data__alternateLink = '{{ alternateLink }}',
data__appDataContents = {{ appDataContents }},
data__canComment = {{ canComment }},
data__canReadRevisions = {{ canReadRevisions }},
data__capabilities = '{{ capabilities }}',
data__clientEncryptionDetails = '{{ clientEncryptionDetails }}',
data__contentRestrictions = '{{ contentRestrictions }}',
data__copyRequiresWriterPermission = {{ copyRequiresWriterPermission }},
data__copyable = {{ copyable }},
data__createdDate = '{{ createdDate }}',
data__defaultOpenWithLink = '{{ defaultOpenWithLink }}',
data__description = '{{ description }}',
data__downloadUrl = '{{ downloadUrl }}',
data__driveId = '{{ driveId }}',
data__editable = {{ editable }},
data__embedLink = '{{ embedLink }}',
data__etag = '{{ etag }}',
data__explicitlyTrashed = {{ explicitlyTrashed }},
data__fileExtension = '{{ fileExtension }}',
data__fileSize = '{{ fileSize }}',
data__folderColorRgb = '{{ folderColorRgb }}',
data__fullFileExtension = '{{ fullFileExtension }}',
data__hasAugmentedPermissions = {{ hasAugmentedPermissions }},
data__hasThumbnail = {{ hasThumbnail }},
data__headRevisionId = '{{ headRevisionId }}',
data__iconLink = '{{ iconLink }}',
data__id = '{{ id }}',
data__imageMediaMetadata = '{{ imageMediaMetadata }}',
data__indexableText = '{{ indexableText }}',
data__inheritedPermissionsDisabled = {{ inheritedPermissionsDisabled }},
data__isAppAuthorized = {{ isAppAuthorized }},
data__kind = '{{ kind }}',
data__labelInfo = '{{ labelInfo }}',
data__labels = '{{ labels }}',
data__lastModifyingUser = '{{ lastModifyingUser }}',
data__lastModifyingUserName = '{{ lastModifyingUserName }}',
data__lastViewedByMeDate = '{{ lastViewedByMeDate }}',
data__linkShareMetadata = '{{ linkShareMetadata }}',
data__markedViewedByMeDate = '{{ markedViewedByMeDate }}',
data__md5Checksum = '{{ md5Checksum }}',
data__mimeType = '{{ mimeType }}',
data__modifiedByMeDate = '{{ modifiedByMeDate }}',
data__modifiedDate = '{{ modifiedDate }}',
data__openWithLinks = '{{ openWithLinks }}',
data__originalFilename = '{{ originalFilename }}',
data__ownedByMe = {{ ownedByMe }},
data__ownerNames = '{{ ownerNames }}',
data__owners = '{{ owners }}',
data__parents = '{{ parents }}',
data__permissionIds = '{{ permissionIds }}',
data__permissions = '{{ permissions }}',
data__properties = '{{ properties }}',
data__quotaBytesUsed = '{{ quotaBytesUsed }}',
data__resourceKey = '{{ resourceKey }}',
data__selfLink = '{{ selfLink }}',
data__sha1Checksum = '{{ sha1Checksum }}',
data__sha256Checksum = '{{ sha256Checksum }}',
data__shareable = {{ shareable }},
data__shared = {{ shared }},
data__sharedWithMeDate = '{{ sharedWithMeDate }}',
data__sharingUser = '{{ sharingUser }}',
data__shortcutDetails = '{{ shortcutDetails }}',
data__spaces = '{{ spaces }}',
data__teamDriveId = '{{ teamDriveId }}',
data__thumbnail = '{{ thumbnail }}',
data__thumbnailLink = '{{ thumbnailLink }}',
data__thumbnailVersion = '{{ thumbnailVersion }}',
data__title = '{{ title }}',
data__trashedDate = '{{ trashedDate }}',
data__trashingUser = '{{ trashingUser }}',
data__userPermission = '{{ userPermission }}',
data__version = '{{ version }}',
data__videoMediaMetadata = '{{ videoMediaMetadata }}',
data__webContentLink = '{{ webContentLink }}',
data__webViewLink = '{{ webViewLink }}',
data__writersCanShare = {{ writersCanShare }}
WHERE 
file_id = '{{ file_id }}' --required
AND add_parents = '{{ add_parents}}'
AND convert = {{ convert}}
AND enforce_single_parent = {{ enforce_single_parent}}
AND include_labels = '{{ include_labels}}'
AND include_permissions_for_view = '{{ include_permissions_for_view}}'
AND modified_date_behavior = '{{ modified_date_behavior}}'
AND new_revision = {{ new_revision}}
AND ocr = {{ ocr}}
AND ocr_language = '{{ ocr_language}}'
AND pinned = {{ pinned}}
AND remove_parents = '{{ remove_parents}}'
AND set_modified_date = {{ set_modified_date}}
AND supports_all_drives = {{ supports_all_drives}}
AND supports_team_drives = {{ supports_team_drives}}
AND timed_text_language = '{{ timed_text_language}}'
AND timed_text_track_name = '{{ timed_text_track_name}}'
AND update_viewed_date = {{ update_viewed_date}}
AND use_content_as_indexable_text = {{ use_content_as_indexable_text}}
RETURNING
id,
alternateLink,
appDataContents,
canComment,
canReadRevisions,
capabilities,
clientEncryptionDetails,
contentRestrictions,
copyRequiresWriterPermission,
copyable,
createdDate,
defaultOpenWithLink,
description,
downloadUrl,
driveId,
editable,
embedLink,
etag,
explicitlyTrashed,
exportLinks,
fileExtension,
fileSize,
folderColorRgb,
fullFileExtension,
hasAugmentedPermissions,
hasThumbnail,
headRevisionId,
iconLink,
imageMediaMetadata,
indexableText,
inheritedPermissionsDisabled,
isAppAuthorized,
kind,
labelInfo,
labels,
lastModifyingUser,
lastModifyingUserName,
lastViewedByMeDate,
linkShareMetadata,
markedViewedByMeDate,
md5Checksum,
mimeType,
modifiedByMeDate,
modifiedDate,
openWithLinks,
originalFilename,
ownedByMe,
ownerNames,
owners,
parents,
permissionIds,
permissions,
properties,
quotaBytesUsed,
resourceKey,
selfLink,
sha1Checksum,
sha256Checksum,
shareable,
shared,
sharedWithMeDate,
sharingUser,
shortcutDetails,
spaces,
teamDriveId,
thumbnail,
thumbnailLink,
thumbnailVersion,
title,
trashedDate,
trashingUser,
userPermission,
version,
videoMediaMetadata,
webContentLink,
webViewLink,
writersCanShare;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Permanently deletes a file owned by the user without moving it to the trash. If the file belongs to a shared drive, the user must be an `organizer` on the parent folder. If the target is a folder, all descendants owned by the user are also deleted.

```sql
DELETE FROM googleworkspace.drivev2.files
WHERE file_id = '{{ file_id }}' --required
AND enforce_single_parent = '{{ enforce_single_parent }}'
AND supports_all_drives = '{{ supports_all_drives }}'
AND supports_team_drives = '{{ supports_team_drives }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="copy"
    values={[
        { label: 'copy', value: 'copy' },
        { label: 'empty_trash', value: 'empty_trash' },
        { label: 'export', value: 'export' },
        { label: 'generate_cse_token', value: 'generate_cse_token' },
        { label: 'generate_ids', value: 'generate_ids' },
        { label: 'modify_labels', value: 'modify_labels' },
        { label: 'touch', value: 'touch' },
        { label: 'trash', value: 'trash' },
        { label: 'untrash', value: 'untrash' },
        { label: 'watch', value: 'watch' }
    ]}
>
<TabItem value="copy">

Creates a copy of the specified file.

```sql
EXEC googleworkspace.drivev2.files.copy 
@fileId='{{ fileId }}' --required, 
@convert={{ convert }}, 
@enforceSingleParent={{ enforceSingleParent }}, 
@includeLabels='{{ includeLabels }}', 
@includePermissionsForView='{{ includePermissionsForView }}', 
@ocr={{ ocr }}, 
@ocrLanguage='{{ ocrLanguage }}', 
@pinned={{ pinned }}, 
@supportsAllDrives={{ supportsAllDrives }}, 
@supportsTeamDrives={{ supportsTeamDrives }}, 
@timedTextLanguage='{{ timedTextLanguage }}', 
@timedTextTrackName='{{ timedTextTrackName }}', 
@visibility='{{ visibility }}' 
@@json=
'{
"alternateLink": "{{ alternateLink }}", 
"appDataContents": {{ appDataContents }}, 
"canComment": {{ canComment }}, 
"canReadRevisions": {{ canReadRevisions }}, 
"capabilities": "{{ capabilities }}", 
"clientEncryptionDetails": "{{ clientEncryptionDetails }}", 
"contentRestrictions": "{{ contentRestrictions }}", 
"copyRequiresWriterPermission": {{ copyRequiresWriterPermission }}, 
"copyable": {{ copyable }}, 
"createdDate": "{{ createdDate }}", 
"defaultOpenWithLink": "{{ defaultOpenWithLink }}", 
"description": "{{ description }}", 
"downloadUrl": "{{ downloadUrl }}", 
"driveId": "{{ driveId }}", 
"editable": {{ editable }}, 
"embedLink": "{{ embedLink }}", 
"etag": "{{ etag }}", 
"explicitlyTrashed": {{ explicitlyTrashed }}, 
"fileExtension": "{{ fileExtension }}", 
"fileSize": "{{ fileSize }}", 
"folderColorRgb": "{{ folderColorRgb }}", 
"fullFileExtension": "{{ fullFileExtension }}", 
"hasAugmentedPermissions": {{ hasAugmentedPermissions }}, 
"hasThumbnail": {{ hasThumbnail }}, 
"headRevisionId": "{{ headRevisionId }}", 
"iconLink": "{{ iconLink }}", 
"id": "{{ id }}", 
"imageMediaMetadata": "{{ imageMediaMetadata }}", 
"indexableText": "{{ indexableText }}", 
"inheritedPermissionsDisabled": {{ inheritedPermissionsDisabled }}, 
"isAppAuthorized": {{ isAppAuthorized }}, 
"kind": "{{ kind }}", 
"labelInfo": "{{ labelInfo }}", 
"labels": "{{ labels }}", 
"lastModifyingUser": "{{ lastModifyingUser }}", 
"lastModifyingUserName": "{{ lastModifyingUserName }}", 
"lastViewedByMeDate": "{{ lastViewedByMeDate }}", 
"linkShareMetadata": "{{ linkShareMetadata }}", 
"markedViewedByMeDate": "{{ markedViewedByMeDate }}", 
"md5Checksum": "{{ md5Checksum }}", 
"mimeType": "{{ mimeType }}", 
"modifiedByMeDate": "{{ modifiedByMeDate }}", 
"modifiedDate": "{{ modifiedDate }}", 
"openWithLinks": "{{ openWithLinks }}", 
"originalFilename": "{{ originalFilename }}", 
"ownedByMe": {{ ownedByMe }}, 
"ownerNames": "{{ ownerNames }}", 
"owners": "{{ owners }}", 
"parents": "{{ parents }}", 
"permissionIds": "{{ permissionIds }}", 
"permissions": "{{ permissions }}", 
"properties": "{{ properties }}", 
"quotaBytesUsed": "{{ quotaBytesUsed }}", 
"resourceKey": "{{ resourceKey }}", 
"selfLink": "{{ selfLink }}", 
"sha1Checksum": "{{ sha1Checksum }}", 
"sha256Checksum": "{{ sha256Checksum }}", 
"shareable": {{ shareable }}, 
"shared": {{ shared }}, 
"sharedWithMeDate": "{{ sharedWithMeDate }}", 
"sharingUser": "{{ sharingUser }}", 
"shortcutDetails": "{{ shortcutDetails }}", 
"spaces": "{{ spaces }}", 
"teamDriveId": "{{ teamDriveId }}", 
"thumbnail": "{{ thumbnail }}", 
"thumbnailLink": "{{ thumbnailLink }}", 
"thumbnailVersion": "{{ thumbnailVersion }}", 
"title": "{{ title }}", 
"trashedDate": "{{ trashedDate }}", 
"trashingUser": "{{ trashingUser }}", 
"userPermission": "{{ userPermission }}", 
"version": "{{ version }}", 
"videoMediaMetadata": "{{ videoMediaMetadata }}", 
"webContentLink": "{{ webContentLink }}", 
"webViewLink": "{{ webViewLink }}", 
"writersCanShare": {{ writersCanShare }}
}'
;
```
</TabItem>
<TabItem value="empty_trash">

Permanently deletes all of the user's trashed files.

```sql
EXEC googleworkspace.drivev2.files.empty_trash 
@driveId='{{ driveId }}', 
@enforceSingleParent={{ enforceSingleParent }}
;
```
</TabItem>
<TabItem value="export">

Exports a Google Workspace document to the requested MIME type and returns exported byte content. Note that the exported content is limited to 10MB.

```sql
EXEC googleworkspace.drivev2.files.export 
@fileId='{{ fileId }}' --required, 
@mimeType='{{ mimeType }}' --required
;
```
</TabItem>
<TabItem value="generate_cse_token">

Generates a CSE token which can be used to create or update CSE files.

```sql
EXEC googleworkspace.drivev2.files.generate_cse_token 
@fileId='{{ fileId }}', 
@parent='{{ parent }}'
;
```
</TabItem>
<TabItem value="generate_ids">

Generates a set of file IDs which can be provided in insert or copy requests.

```sql
EXEC googleworkspace.drivev2.files.generate_ids 
@maxResults='{{ maxResults }}', 
@space='{{ space }}', 
@type='{{ type }}'
;
```
</TabItem>
<TabItem value="modify_labels">

Modifies the set of labels applied to a file. Returns a list of the labels that were added or modified.

```sql
EXEC googleworkspace.drivev2.files.modify_labels 
@fileId='{{ fileId }}' --required 
@@json=
'{
"kind": "{{ kind }}", 
"labelModifications": "{{ labelModifications }}"
}'
;
```
</TabItem>
<TabItem value="touch">

Set the file's updated time to the current server time.

```sql
EXEC googleworkspace.drivev2.files.touch 
@fileId='{{ fileId }}' --required, 
@includeLabels='{{ includeLabels }}', 
@includePermissionsForView='{{ includePermissionsForView }}', 
@supportsAllDrives={{ supportsAllDrives }}, 
@supportsTeamDrives={{ supportsTeamDrives }}
;
```
</TabItem>
<TabItem value="trash">

Moves a file to the trash. The currently authenticated user must own the file or be at least a `fileOrganizer` on the parent for shared drive files.

```sql
EXEC googleworkspace.drivev2.files.trash 
@fileId='{{ fileId }}' --required, 
@includeLabels='{{ includeLabels }}', 
@includePermissionsForView='{{ includePermissionsForView }}', 
@supportsAllDrives={{ supportsAllDrives }}, 
@supportsTeamDrives={{ supportsTeamDrives }}
;
```
</TabItem>
<TabItem value="untrash">

Restores a file from the trash. The currently authenticated user must own the file or be at least a `fileOrganizer` on the parent for shared drive files.

```sql
EXEC googleworkspace.drivev2.files.untrash 
@fileId='{{ fileId }}' --required, 
@includeLabels='{{ includeLabels }}', 
@includePermissionsForView='{{ includePermissionsForView }}', 
@supportsAllDrives={{ supportsAllDrives }}, 
@supportsTeamDrives={{ supportsTeamDrives }}
;
```
</TabItem>
<TabItem value="watch">

Subscribes to changes to a file.

```sql
EXEC googleworkspace.drivev2.files.watch 
@fileId='{{ fileId }}' --required, 
@acknowledgeAbuse={{ acknowledgeAbuse }}, 
@includeLabels='{{ includeLabels }}', 
@includePermissionsForView='{{ includePermissionsForView }}', 
@projection='{{ projection }}', 
@revisionId='{{ revisionId }}', 
@supportsAllDrives={{ supportsAllDrives }}, 
@supportsTeamDrives={{ supportsTeamDrives }}, 
@updateViewedDate={{ updateViewedDate }} 
@@json=
'{
"address": "{{ address }}", 
"expiration": "{{ expiration }}", 
"id": "{{ id }}", 
"kind": "{{ kind }}", 
"params": "{{ params }}", 
"payload": {{ payload }}, 
"resourceId": "{{ resourceId }}", 
"resourceUri": "{{ resourceUri }}", 
"token": "{{ token }}", 
"type": "{{ type }}"
}'
;
```
</TabItem>
</Tabs>
