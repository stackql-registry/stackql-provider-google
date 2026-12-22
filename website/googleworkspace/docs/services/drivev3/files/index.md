--- 
title: files
hide_title: false
hide_table_of_contents: false
keywords:
  - files
  - drivev3
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the files resource in the googleworkspace drivev3 service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivev3.files" /></td></tr>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the file. This isn't necessarily unique within a folder. Note that for immutable items such as the top-level folders of shared drives, the My Drive root folder, and the Application Data folder, the name is constant.</td>
</tr>
<tr>
    <td><CopyableCode code="appProperties" /></td>
    <td><code>object</code></td>
    <td>A collection of arbitrary key-value pairs which are private to the requesting app. Entries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with a OAuth 2 client ID. You cannot use an API key to retrieve private properties.</td>
</tr>
<tr>
    <td><CopyableCode code="capabilities" /></td>
    <td><code>object</code></td>
    <td>Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take. For more information, see [Understand file capabilities](https://developers.google.com/workspace/drive/api/guides/manage-sharing#capabilities).</td>
</tr>
<tr>
    <td><CopyableCode code="clientEncryptionDetails" /></td>
    <td><code>object</code></td>
    <td>Client Side Encryption related details. Contains details about the encryption state of the file and details regarding the encryption mechanism that clients need to use when decrypting the contents of this item. This will only be present on files and not on folders or shortcuts. (id: ClientEncryptionDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="contentHints" /></td>
    <td><code>object</code></td>
    <td>Additional information about the content of the file. These fields are never populated in responses.</td>
</tr>
<tr>
    <td><CopyableCode code="contentRestrictions" /></td>
    <td><code>array</code></td>
    <td>Restrictions for accessing the content of the file. Only populated if such a restriction exists.</td>
</tr>
<tr>
    <td><CopyableCode code="copyRequiresWriterPermission" /></td>
    <td><code>boolean</code></td>
    <td>Whether the options to copy, print, or download this file should be disabled for readers and commenters.</td>
</tr>
<tr>
    <td><CopyableCode code="createdTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time at which the file was created (RFC 3339 date-time).</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A short description of the file.</td>
</tr>
<tr>
    <td><CopyableCode code="downloadRestrictions" /></td>
    <td><code>object</code></td>
    <td>Download restrictions applied on the file. (id: DownloadRestrictionsMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="driveId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="explicitlyTrashed" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.</td>
</tr>
<tr>
    <td><CopyableCode code="exportLinks" /></td>
    <td><code>object</code></td>
    <td>Output only. Links for exporting Docs Editors files to specific formats.</td>
</tr>
<tr>
    <td><CopyableCode code="fileExtension" /></td>
    <td><code>string</code></td>
    <td>Output only. The final component of `fullFileExtension`. This is only available for files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="folderColorRgb" /></td>
    <td><code>string</code></td>
    <td>The color for a folder or a shortcut to a folder as an RGB hex string. The supported colors are published in the `folderColorPalette` field of the [`about`](/workspace/drive/api/reference/rest/v3/about) resource. If an unsupported color is specified, the closest color in the palette is used instead.</td>
</tr>
<tr>
    <td><CopyableCode code="fullFileExtension" /></td>
    <td><code>string</code></td>
    <td>Output only. The full file extension extracted from the `name` field. May contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive. This is automatically updated when the `name` field changes, however it's not cleared if the new name doesn't contain a valid extension.</td>
</tr>
<tr>
    <td><CopyableCode code="hasAugmentedPermissions" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="hasThumbnail" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this file has a thumbnail. This doesn't indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.</td>
</tr>
<tr>
    <td><CopyableCode code="headRevisionId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the file's head revision. This is currently only available for files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="iconLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A static, unauthenticated link to the file's icon.</td>
</tr>
<tr>
    <td><CopyableCode code="imageMediaMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Additional metadata about image media, if available.</td>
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
    <td>Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#file"`. (default: drive#file)</td>
</tr>
<tr>
    <td><CopyableCode code="labelInfo" /></td>
    <td><code>object</code></td>
    <td>Label information on the file.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifyingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="linkShareMetadata" /></td>
    <td><code>object</code></td>
    <td>Contains details about the link URLs that clients are using to refer to this item.</td>
</tr>
<tr>
    <td><CopyableCode code="md5Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="mimeType" /></td>
    <td><code>string</code></td>
    <td>The MIME type of the file. Google Drive attempts to automatically detect an appropriate value from uploaded content, if no value is provided. The value cannot be changed unless a new revision is uploaded. If a file is created with a Google Doc MIME type, the uploaded content is imported, if possible. The supported import formats are published in the [`about`](/workspace/drive/api/reference/rest/v3/about) resource.</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedByMe" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file has been modified by this user.</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedByMeTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The last time the file was modified by the user (RFC 3339 date-time).</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>he last time the file was modified by anyone (RFC 3339 date-time). Note that setting modifiedTime will also update modifiedByMeTime for the user.</td>
</tr>
<tr>
    <td><CopyableCode code="originalFilename" /></td>
    <td><code>string</code></td>
    <td>The original filename of the uploaded content if available, or else the original value of the `name` field. This is only available for files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="ownedByMe" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the user owns the file. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="owners" /></td>
    <td><code>array</code></td>
    <td>Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="parents" /></td>
    <td><code>array</code></td>
    <td>The ID of the parent folder containing the file. A file can only have one parent folder; specifying multiple parents isn't supported. If not specified as part of a create request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parent of the source file. Update requests must use the `addParents` and `removeParents` parameters to modify the parents list.</td>
</tr>
<tr>
    <td><CopyableCode code="permissionIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of permission IDs for users with access to this file.</td>
</tr>
<tr>
    <td><CopyableCode code="permissions" /></td>
    <td><code>array</code></td>
    <td>Output only. The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>A collection of arbitrary key-value pairs which are visible to all apps. Entries with null values are cleared in update and copy requests.</td>
</tr>
<tr>
    <td><CopyableCode code="quotaBytesUsed" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with `keepForever` enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceKey" /></td>
    <td><code>string</code></td>
    <td>Output only. A key needed to access the item via a shared link.</td>
</tr>
<tr>
    <td><CopyableCode code="sha1Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="sha256Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="shared" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file has been shared. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="sharedWithMeTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time at which the file was shared with the user, if applicable (RFC 3339 date-time).</td>
</tr>
<tr>
    <td><CopyableCode code="sharingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="shortcutDetails" /></td>
    <td><code>object</code></td>
    <td>Information about a shortcut file.</td>
</tr>
<tr>
    <td><CopyableCode code="size" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Size in bytes of blobs and Google Workspace editor files. Won't be populated for files that have no size, like shortcuts and folders.</td>
</tr>
<tr>
    <td><CopyableCode code="spaces" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of spaces which contain the file. The currently supported values are `drive`, `appDataFolder`, and `photos`.</td>
</tr>
<tr>
    <td><CopyableCode code="starred" /></td>
    <td><code>boolean</code></td>
    <td>Whether the user has starred the file.</td>
</tr>
<tr>
    <td><CopyableCode code="teamDriveId" /></td>
    <td><code>string</code></td>
    <td>Deprecated: Output only. Use `driveId` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="thumbnailLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Not intended for direct usage on web applications due to [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policies. Consider using a proxy server. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in `files.thumbnailLink` must be fetched using a credentialed request.</td>
</tr>
<tr>
    <td><CopyableCode code="thumbnailVersion" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The thumbnail version for use in thumbnail cache invalidation.</td>
</tr>
<tr>
    <td><CopyableCode code="trashed" /></td>
    <td><code>boolean</code></td>
    <td>Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner may trash a file, but other users can still access the file in the owner's trash until it's permanently deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="trashedTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="trashingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.</td>
</tr>
<tr>
    <td><CopyableCode code="videoMediaMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Additional metadata about video media. This may not be available immediately upon upload.</td>
</tr>
<tr>
    <td><CopyableCode code="viewedByMe" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file has been viewed by this user.</td>
</tr>
<tr>
    <td><CopyableCode code="viewedByMeTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The last time the file was viewed by the user (RFC 3339 date-time).</td>
</tr>
<tr>
    <td><CopyableCode code="viewersCanCopyContent" /></td>
    <td><code>boolean</code></td>
    <td>Deprecated: Use `copyRequiresWriterPermission` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="webContentLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="webViewLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link for opening the file in a relevant Google editor or viewer in a browser.</td>
</tr>
<tr>
    <td><CopyableCode code="writersCanShare" /></td>
    <td><code>boolean</code></td>
    <td>Whether users with only `writer` permission can modify the file's permissions. Not populated for items in shared drives.</td>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the file. This isn't necessarily unique within a folder. Note that for immutable items such as the top-level folders of shared drives, the My Drive root folder, and the Application Data folder, the name is constant.</td>
</tr>
<tr>
    <td><CopyableCode code="appProperties" /></td>
    <td><code>object</code></td>
    <td>A collection of arbitrary key-value pairs which are private to the requesting app. Entries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with a OAuth 2 client ID. You cannot use an API key to retrieve private properties.</td>
</tr>
<tr>
    <td><CopyableCode code="capabilities" /></td>
    <td><code>object</code></td>
    <td>Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take. For more information, see [Understand file capabilities](https://developers.google.com/workspace/drive/api/guides/manage-sharing#capabilities).</td>
</tr>
<tr>
    <td><CopyableCode code="clientEncryptionDetails" /></td>
    <td><code>object</code></td>
    <td>Client Side Encryption related details. Contains details about the encryption state of the file and details regarding the encryption mechanism that clients need to use when decrypting the contents of this item. This will only be present on files and not on folders or shortcuts. (id: ClientEncryptionDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="contentHints" /></td>
    <td><code>object</code></td>
    <td>Additional information about the content of the file. These fields are never populated in responses.</td>
</tr>
<tr>
    <td><CopyableCode code="contentRestrictions" /></td>
    <td><code>array</code></td>
    <td>Restrictions for accessing the content of the file. Only populated if such a restriction exists.</td>
</tr>
<tr>
    <td><CopyableCode code="copyRequiresWriterPermission" /></td>
    <td><code>boolean</code></td>
    <td>Whether the options to copy, print, or download this file should be disabled for readers and commenters.</td>
</tr>
<tr>
    <td><CopyableCode code="createdTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time at which the file was created (RFC 3339 date-time).</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A short description of the file.</td>
</tr>
<tr>
    <td><CopyableCode code="downloadRestrictions" /></td>
    <td><code>object</code></td>
    <td>Download restrictions applied on the file. (id: DownloadRestrictionsMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="driveId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="explicitlyTrashed" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.</td>
</tr>
<tr>
    <td><CopyableCode code="exportLinks" /></td>
    <td><code>object</code></td>
    <td>Output only. Links for exporting Docs Editors files to specific formats.</td>
</tr>
<tr>
    <td><CopyableCode code="fileExtension" /></td>
    <td><code>string</code></td>
    <td>Output only. The final component of `fullFileExtension`. This is only available for files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="folderColorRgb" /></td>
    <td><code>string</code></td>
    <td>The color for a folder or a shortcut to a folder as an RGB hex string. The supported colors are published in the `folderColorPalette` field of the [`about`](/workspace/drive/api/reference/rest/v3/about) resource. If an unsupported color is specified, the closest color in the palette is used instead.</td>
</tr>
<tr>
    <td><CopyableCode code="fullFileExtension" /></td>
    <td><code>string</code></td>
    <td>Output only. The full file extension extracted from the `name` field. May contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive. This is automatically updated when the `name` field changes, however it's not cleared if the new name doesn't contain a valid extension.</td>
</tr>
<tr>
    <td><CopyableCode code="hasAugmentedPermissions" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="hasThumbnail" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this file has a thumbnail. This doesn't indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.</td>
</tr>
<tr>
    <td><CopyableCode code="headRevisionId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the file's head revision. This is currently only available for files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="iconLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A static, unauthenticated link to the file's icon.</td>
</tr>
<tr>
    <td><CopyableCode code="imageMediaMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Additional metadata about image media, if available.</td>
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
    <td>Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#file"`. (default: drive#file)</td>
</tr>
<tr>
    <td><CopyableCode code="labelInfo" /></td>
    <td><code>object</code></td>
    <td>Label information on the file.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifyingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="linkShareMetadata" /></td>
    <td><code>object</code></td>
    <td>Contains details about the link URLs that clients are using to refer to this item.</td>
</tr>
<tr>
    <td><CopyableCode code="md5Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="mimeType" /></td>
    <td><code>string</code></td>
    <td>The MIME type of the file. Google Drive attempts to automatically detect an appropriate value from uploaded content, if no value is provided. The value cannot be changed unless a new revision is uploaded. If a file is created with a Google Doc MIME type, the uploaded content is imported, if possible. The supported import formats are published in the [`about`](/workspace/drive/api/reference/rest/v3/about) resource.</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedByMe" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file has been modified by this user.</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedByMeTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The last time the file was modified by the user (RFC 3339 date-time).</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>he last time the file was modified by anyone (RFC 3339 date-time). Note that setting modifiedTime will also update modifiedByMeTime for the user.</td>
</tr>
<tr>
    <td><CopyableCode code="originalFilename" /></td>
    <td><code>string</code></td>
    <td>The original filename of the uploaded content if available, or else the original value of the `name` field. This is only available for files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="ownedByMe" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the user owns the file. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="owners" /></td>
    <td><code>array</code></td>
    <td>Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="parents" /></td>
    <td><code>array</code></td>
    <td>The ID of the parent folder containing the file. A file can only have one parent folder; specifying multiple parents isn't supported. If not specified as part of a create request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parent of the source file. Update requests must use the `addParents` and `removeParents` parameters to modify the parents list.</td>
</tr>
<tr>
    <td><CopyableCode code="permissionIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of permission IDs for users with access to this file.</td>
</tr>
<tr>
    <td><CopyableCode code="permissions" /></td>
    <td><code>array</code></td>
    <td>Output only. The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>A collection of arbitrary key-value pairs which are visible to all apps. Entries with null values are cleared in update and copy requests.</td>
</tr>
<tr>
    <td><CopyableCode code="quotaBytesUsed" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with `keepForever` enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceKey" /></td>
    <td><code>string</code></td>
    <td>Output only. A key needed to access the item via a shared link.</td>
</tr>
<tr>
    <td><CopyableCode code="sha1Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="sha256Checksum" /></td>
    <td><code>string</code></td>
    <td>Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.</td>
</tr>
<tr>
    <td><CopyableCode code="shared" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file has been shared. Not populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="sharedWithMeTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time at which the file was shared with the user, if applicable (RFC 3339 date-time).</td>
</tr>
<tr>
    <td><CopyableCode code="sharingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="shortcutDetails" /></td>
    <td><code>object</code></td>
    <td>Information about a shortcut file.</td>
</tr>
<tr>
    <td><CopyableCode code="size" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Size in bytes of blobs and Google Workspace editor files. Won't be populated for files that have no size, like shortcuts and folders.</td>
</tr>
<tr>
    <td><CopyableCode code="spaces" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of spaces which contain the file. The currently supported values are `drive`, `appDataFolder`, and `photos`.</td>
</tr>
<tr>
    <td><CopyableCode code="starred" /></td>
    <td><code>boolean</code></td>
    <td>Whether the user has starred the file.</td>
</tr>
<tr>
    <td><CopyableCode code="teamDriveId" /></td>
    <td><code>string</code></td>
    <td>Deprecated: Output only. Use `driveId` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="thumbnailLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Not intended for direct usage on web applications due to [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policies. Consider using a proxy server. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in `files.thumbnailLink` must be fetched using a credentialed request.</td>
</tr>
<tr>
    <td><CopyableCode code="thumbnailVersion" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The thumbnail version for use in thumbnail cache invalidation.</td>
</tr>
<tr>
    <td><CopyableCode code="trashed" /></td>
    <td><code>boolean</code></td>
    <td>Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner may trash a file, but other users can still access the file in the owner's trash until it's permanently deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="trashedTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.</td>
</tr>
<tr>
    <td><CopyableCode code="trashingUser" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.</td>
</tr>
<tr>
    <td><CopyableCode code="videoMediaMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Additional metadata about video media. This may not be available immediately upon upload.</td>
</tr>
<tr>
    <td><CopyableCode code="viewedByMe" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the file has been viewed by this user.</td>
</tr>
<tr>
    <td><CopyableCode code="viewedByMeTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The last time the file was viewed by the user (RFC 3339 date-time).</td>
</tr>
<tr>
    <td><CopyableCode code="viewersCanCopyContent" /></td>
    <td><code>boolean</code></td>
    <td>Deprecated: Use `copyRequiresWriterPermission` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="webContentLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.</td>
</tr>
<tr>
    <td><CopyableCode code="webViewLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link for opening the file in a relevant Google editor or viewer in a browser.</td>
</tr>
<tr>
    <td><CopyableCode code="writersCanShare" /></td>
    <td><code>boolean</code></td>
    <td>Whether users with only `writer` permission can modify the file's permissions. Not populated for items in shared drives.</td>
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
    <td><a href="#parameter-acknowledge_abuse"><code>acknowledge_abuse</code></a>, <a href="#parameter-include_labels"><code>include_labels</code></a>, <a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a></td>
    <td> Gets a file's metadata or content by ID. For more information, see [Search for files and folders](https://developers.google.com/workspace/drive/api/guides/search-files). If you provide the URL parameter `alt=media`, then the response includes the file contents in the response body. Downloading content with `alt=media` only works if the file is stored in Drive. To download Google Docs, Sheets, and Slides use [`files.export`](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export) instead. For more information, see [Download and export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads).</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-corpora"><code>corpora</code></a>, <a href="#parameter-corpus"><code>corpus</code></a>, <a href="#parameter-drive_id"><code>drive_id</code></a>, <a href="#parameter-include_items_from_all_drives"><code>include_items_from_all_drives</code></a>, <a href="#parameter-include_labels"><code>include_labels</code></a>, <a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-include_team_drive_items"><code>include_team_drive_items</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-q"><code>q</code></a>, <a href="#parameter-spaces"><code>spaces</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-team_drive_id"><code>team_drive_id</code></a></td>
    <td> Lists the user's files. For more information, see [Search for files and folders](https://developers.google.com/workspace/drive/api/guides/search-files). This method accepts the `q` parameter, which is a search query combining one or more search terms. This method returns *all* files by default, including trashed files. If you don't want trashed files to appear in the list, use the `trashed=false` query parameter to remove trashed files from the results.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td></td>
    <td><a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-ignore_default_visibility"><code>ignore_default_visibility</code></a>, <a href="#parameter-include_labels"><code>include_labels</code></a>, <a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-keep_revision_forever"><code>keep_revision_forever</code></a>, <a href="#parameter-ocr_language"><code>ocr_language</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-use_content_as_indexable_text"><code>use_content_as_indexable_text</code></a></td>
    <td> Creates a file. For more information, see [Create and manage files](https://developers.google.com/workspace/drive/api/guides/create-file). This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:* `*/*` (Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information, see [Google Workspace and Google Drive supported MIME types](https://developers.google.com/workspace/drive/api/guides/mime-types).) For more information on uploading files, see [Upload file data](https://developers.google.com/workspace/drive/api/guides/manage-uploads). Apps creating shortcuts with the `create` method must specify the MIME type `application/vnd.google-apps.shortcut`. Apps should specify a file extension in the `name` property when inserting files with the API. For example, an operation to insert a JPEG file should specify something like `"name": "cat.jpg"` in the metadata. Subsequent `GET` requests include the read-only `fileExtension` property populated with the extension originally specified in the `name` property. When a Google Drive user requests to download a file, or when the file is downloaded through the sync client, Drive builds a full filename (with extension) based on the name. In cases where the extension is missing, Drive attempts to determine the extension based on the file's MIME type.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-add_parents"><code>add_parents</code></a>, <a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-include_labels"><code>include_labels</code></a>, <a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-keep_revision_forever"><code>keep_revision_forever</code></a>, <a href="#parameter-ocr_language"><code>ocr_language</code></a>, <a href="#parameter-remove_parents"><code>remove_parents</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-use_content_as_indexable_text"><code>use_content_as_indexable_text</code></a></td>
    <td> Updates a file's metadata, content, or both. When calling this method, only populate fields in the request that you want to modify. When updating fields, some fields might be changed automatically, such as `modifiedDate`. This method supports patch semantics. This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:* `*/*` (Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information, see [Google Workspace and Google Drive supported MIME types](https://developers.google.com/workspace/drive/api/guides/mime-types).) For more information on uploading files, see [Upload file data](https://developers.google.com/workspace/drive/api/guides/manage-uploads).</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a></td>
    <td>Permanently deletes a file owned by the user without moving it to the trash. For more information, see [Trash or delete files and folders](https://developers.google.com/workspace/drive/api/guides/delete). If the file belongs to a shared drive, the user must be an `organizer` on the parent folder. If the target is a folder, all descendants owned by the user are also deleted.</td>
</tr>
<tr>
    <td><a href="#copy"><CopyableCode code="copy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a></td>
    <td><a href="#parameter-enforceSingleParent"><code>enforceSingleParent</code></a>, <a href="#parameter-ignoreDefaultVisibility"><code>ignoreDefaultVisibility</code></a>, <a href="#parameter-includeLabels"><code>includeLabels</code></a>, <a href="#parameter-includePermissionsForView"><code>includePermissionsForView</code></a>, <a href="#parameter-keepRevisionForever"><code>keepRevisionForever</code></a>, <a href="#parameter-ocrLanguage"><code>ocrLanguage</code></a>, <a href="#parameter-supportsAllDrives"><code>supportsAllDrives</code></a>, <a href="#parameter-supportsTeamDrives"><code>supportsTeamDrives</code></a></td>
    <td>Creates a copy of a file and applies any requested updates with patch semantics. For more information, see [Create and manage files](https://developers.google.com/workspace/drive/api/guides/create-file).</td>
</tr>
<tr>
    <td><a href="#download"><CopyableCode code="download" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a></td>
    <td><a href="#parameter-mimeType"><code>mimeType</code></a>, <a href="#parameter-revisionId"><code>revisionId</code></a></td>
    <td>Downloads the content of a file. For more information, see [Download and export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads). Operations are valid for 24 hours from the time of creation.</td>
</tr>
<tr>
    <td><a href="#empty_trash"><CopyableCode code="empty_trash" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td></td>
    <td><a href="#parameter-driveId"><code>driveId</code></a>, <a href="#parameter-enforceSingleParent"><code>enforceSingleParent</code></a></td>
    <td>Permanently deletes all of the user's trashed files. For more information, see [Trash or delete files and folders](https://developers.google.com/workspace/drive/api/guides/delete).</td>
</tr>
<tr>
    <td><a href="#export"><CopyableCode code="export" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a>, <a href="#parameter-mimeType"><code>mimeType</code></a></td>
    <td></td>
    <td>Exports a Google Workspace document to the requested MIME type and returns exported byte content. For more information, see [Download and export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads). Note that the exported content is limited to 10 MB.</td>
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
    <td><a href="#parameter-count"><code>count</code></a>, <a href="#parameter-space"><code>space</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Generates a set of file IDs which can be provided in create or copy requests. For more information, see [Create and manage files](https://developers.google.com/workspace/drive/api/guides/create-file).</td>
</tr>
<tr>
    <td><a href="#modify_labels"><CopyableCode code="modify_labels" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a></td>
    <td></td>
    <td>Modifies the set of labels applied to a file. For more information, see [Set a label field on a file](https://developers.google.com/workspace/drive/api/guides/set-label). Returns a list of the labels that were added or modified.</td>
</tr>
<tr>
    <td><a href="#watch"><CopyableCode code="watch" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-fileId"><code>fileId</code></a></td>
    <td><a href="#parameter-acknowledgeAbuse"><code>acknowledgeAbuse</code></a>, <a href="#parameter-includeLabels"><code>includeLabels</code></a>, <a href="#parameter-includePermissionsForView"><code>includePermissionsForView</code></a>, <a href="#parameter-supportsAllDrives"><code>supportsAllDrives</code></a>, <a href="#parameter-supportsTeamDrives"><code>supportsTeamDrives</code></a></td>
    <td>Subscribes to changes to a file. For more information, see [Notifications for resource changes](https://developers.google.com/workspace/drive/api/guides/push).</td>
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
<tr id="parameter-count">
    <td><CopyableCode code="count" /></td>
    <td><code>integer (int32)</code></td>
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
<tr id="parameter-ignoreDefaultVisibility">
    <td><CopyableCode code="ignoreDefaultVisibility" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-ignore_default_visibility">
    <td><CopyableCode code="ignore_default_visibility" /></td>
    <td><code>boolean</code></td>
    <td> (wire: ignoreDefaultVisibility)</td>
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
<tr id="parameter-keepRevisionForever">
    <td><CopyableCode code="keepRevisionForever" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-keep_revision_forever">
    <td><CopyableCode code="keep_revision_forever" /></td>
    <td><code>boolean</code></td>
    <td> (wire: keepRevisionForever)</td>
</tr>
<tr id="parameter-mimeType">
    <td><CopyableCode code="mimeType" /></td>
    <td><code>string</code></td>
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
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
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
<tr id="parameter-type">
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-use_content_as_indexable_text">
    <td><CopyableCode code="use_content_as_indexable_text" /></td>
    <td><code>boolean</code></td>
    <td> (wire: useContentAsIndexableText)</td>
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

 Gets a file's metadata or content by ID. For more information, see [Search for files and folders](https://developers.google.com/workspace/drive/api/guides/search-files). If you provide the URL parameter `alt=media`, then the response includes the file contents in the response body. Downloading content with `alt=media` only works if the file is stored in Drive. To download Google Docs, Sheets, and Slides use [`files.export`](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export) instead. For more information, see [Download and export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads).

```sql
SELECT
id,
name,
appProperties,
capabilities,
clientEncryptionDetails,
contentHints,
contentRestrictions,
copyRequiresWriterPermission,
createdTime,
description,
downloadRestrictions,
driveId,
explicitlyTrashed,
exportLinks,
fileExtension,
folderColorRgb,
fullFileExtension,
hasAugmentedPermissions,
hasThumbnail,
headRevisionId,
iconLink,
imageMediaMetadata,
inheritedPermissionsDisabled,
isAppAuthorized,
kind,
labelInfo,
lastModifyingUser,
linkShareMetadata,
md5Checksum,
mimeType,
modifiedByMe,
modifiedByMeTime,
modifiedTime,
originalFilename,
ownedByMe,
owners,
parents,
permissionIds,
permissions,
properties,
quotaBytesUsed,
resourceKey,
sha1Checksum,
sha256Checksum,
shared,
sharedWithMeTime,
sharingUser,
shortcutDetails,
size,
spaces,
starred,
teamDriveId,
thumbnailLink,
thumbnailVersion,
trashed,
trashedTime,
trashingUser,
version,
videoMediaMetadata,
viewedByMe,
viewedByMeTime,
viewersCanCopyContent,
webContentLink,
webViewLink,
writersCanShare
FROM googleworkspace.drivev3.files
WHERE file_id = '{{ file_id }}' -- required
AND acknowledge_abuse = '{{ acknowledge_abuse }}'
AND include_labels = '{{ include_labels }}'
AND include_permissions_for_view = '{{ include_permissions_for_view }}'
AND supports_all_drives = '{{ supports_all_drives }}'
AND supports_team_drives = '{{ supports_team_drives }}'
;
```
</TabItem>
<TabItem value="list">

 Lists the user's files. For more information, see [Search for files and folders](https://developers.google.com/workspace/drive/api/guides/search-files). This method accepts the `q` parameter, which is a search query combining one or more search terms. This method returns *all* files by default, including trashed files. If you don't want trashed files to appear in the list, use the `trashed=false` query parameter to remove trashed files from the results.

```sql
SELECT
id,
name,
appProperties,
capabilities,
clientEncryptionDetails,
contentHints,
contentRestrictions,
copyRequiresWriterPermission,
createdTime,
description,
downloadRestrictions,
driveId,
explicitlyTrashed,
exportLinks,
fileExtension,
folderColorRgb,
fullFileExtension,
hasAugmentedPermissions,
hasThumbnail,
headRevisionId,
iconLink,
imageMediaMetadata,
inheritedPermissionsDisabled,
isAppAuthorized,
kind,
labelInfo,
lastModifyingUser,
linkShareMetadata,
md5Checksum,
mimeType,
modifiedByMe,
modifiedByMeTime,
modifiedTime,
originalFilename,
ownedByMe,
owners,
parents,
permissionIds,
permissions,
properties,
quotaBytesUsed,
resourceKey,
sha1Checksum,
sha256Checksum,
shared,
sharedWithMeTime,
sharingUser,
shortcutDetails,
size,
spaces,
starred,
teamDriveId,
thumbnailLink,
thumbnailVersion,
trashed,
trashedTime,
trashingUser,
version,
videoMediaMetadata,
viewedByMe,
viewedByMeTime,
viewersCanCopyContent,
webContentLink,
webViewLink,
writersCanShare
FROM googleworkspace.drivev3.files
WHERE corpora = '{{ corpora }}'
AND corpus = '{{ corpus }}'
AND drive_id = '{{ drive_id }}'
AND include_items_from_all_drives = '{{ include_items_from_all_drives }}'
AND include_labels = '{{ include_labels }}'
AND include_permissions_for_view = '{{ include_permissions_for_view }}'
AND include_team_drive_items = '{{ include_team_drive_items }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

 Creates a file. For more information, see [Create and manage files](https://developers.google.com/workspace/drive/api/guides/create-file). This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:* `*/*` (Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information, see [Google Workspace and Google Drive supported MIME types](https://developers.google.com/workspace/drive/api/guides/mime-types).) For more information on uploading files, see [Upload file data](https://developers.google.com/workspace/drive/api/guides/manage-uploads). Apps creating shortcuts with the `create` method must specify the MIME type `application/vnd.google-apps.shortcut`. Apps should specify a file extension in the `name` property when inserting files with the API. For example, an operation to insert a JPEG file should specify something like `"name": "cat.jpg"` in the metadata. Subsequent `GET` requests include the read-only `fileExtension` property populated with the extension originally specified in the `name` property. When a Google Drive user requests to download a file, or when the file is downloaded through the sync client, Drive builds a full filename (with extension) based on the name. In cases where the extension is missing, Drive attempts to determine the extension based on the file's MIME type.

```sql
INSERT INTO googleworkspace.drivev3.files (
data__appProperties,
data__capabilities,
data__clientEncryptionDetails,
data__contentHints,
data__contentRestrictions,
data__copyRequiresWriterPermission,
data__createdTime,
data__description,
data__downloadRestrictions,
data__driveId,
data__explicitlyTrashed,
data__fileExtension,
data__folderColorRgb,
data__fullFileExtension,
data__hasAugmentedPermissions,
data__hasThumbnail,
data__headRevisionId,
data__iconLink,
data__id,
data__imageMediaMetadata,
data__inheritedPermissionsDisabled,
data__isAppAuthorized,
data__kind,
data__labelInfo,
data__lastModifyingUser,
data__linkShareMetadata,
data__md5Checksum,
data__mimeType,
data__modifiedByMe,
data__modifiedByMeTime,
data__modifiedTime,
data__name,
data__originalFilename,
data__ownedByMe,
data__owners,
data__parents,
data__permissionIds,
data__permissions,
data__properties,
data__quotaBytesUsed,
data__resourceKey,
data__sha1Checksum,
data__sha256Checksum,
data__shared,
data__sharedWithMeTime,
data__sharingUser,
data__shortcutDetails,
data__size,
data__spaces,
data__starred,
data__teamDriveId,
data__thumbnailLink,
data__thumbnailVersion,
data__trashed,
data__trashedTime,
data__trashingUser,
data__version,
data__videoMediaMetadata,
data__viewedByMe,
data__viewedByMeTime,
data__viewersCanCopyContent,
data__webContentLink,
data__webViewLink,
data__writersCanShare,
enforce_single_parent,
ignore_default_visibility,
include_labels,
include_permissions_for_view,
keep_revision_forever,
ocr_language,
supports_all_drives,
supports_team_drives,
use_content_as_indexable_text
)
SELECT 
'{{ appProperties }}',
'{{ capabilities }}',
'{{ clientEncryptionDetails }}',
'{{ contentHints }}',
'{{ contentRestrictions }}',
{{ copyRequiresWriterPermission }},
'{{ createdTime }}',
'{{ description }}',
'{{ downloadRestrictions }}',
'{{ driveId }}',
{{ explicitlyTrashed }},
'{{ fileExtension }}',
'{{ folderColorRgb }}',
'{{ fullFileExtension }}',
{{ hasAugmentedPermissions }},
{{ hasThumbnail }},
'{{ headRevisionId }}',
'{{ iconLink }}',
'{{ id }}',
'{{ imageMediaMetadata }}',
{{ inheritedPermissionsDisabled }},
{{ isAppAuthorized }},
'{{ kind }}',
'{{ labelInfo }}',
'{{ lastModifyingUser }}',
'{{ linkShareMetadata }}',
'{{ md5Checksum }}',
'{{ mimeType }}',
{{ modifiedByMe }},
'{{ modifiedByMeTime }}',
'{{ modifiedTime }}',
'{{ name }}',
'{{ originalFilename }}',
{{ ownedByMe }},
'{{ owners }}',
'{{ parents }}',
'{{ permissionIds }}',
'{{ permissions }}',
'{{ properties }}',
'{{ quotaBytesUsed }}',
'{{ resourceKey }}',
'{{ sha1Checksum }}',
'{{ sha256Checksum }}',
{{ shared }},
'{{ sharedWithMeTime }}',
'{{ sharingUser }}',
'{{ shortcutDetails }}',
'{{ size }}',
'{{ spaces }}',
{{ starred }},
'{{ teamDriveId }}',
'{{ thumbnailLink }}',
'{{ thumbnailVersion }}',
{{ trashed }},
'{{ trashedTime }}',
'{{ trashingUser }}',
'{{ version }}',
'{{ videoMediaMetadata }}',
{{ viewedByMe }},
'{{ viewedByMeTime }}',
{{ viewersCanCopyContent }},
'{{ webContentLink }}',
'{{ webViewLink }}',
{{ writersCanShare }},
'{{ enforce_single_parent }}',
'{{ ignore_default_visibility }}',
'{{ include_labels }}',
'{{ include_permissions_for_view }}',
'{{ keep_revision_forever }}',
'{{ ocr_language }}',
'{{ supports_all_drives }}',
'{{ supports_team_drives }}',
'{{ use_content_as_indexable_text }}'
RETURNING
id,
name,
appProperties,
capabilities,
clientEncryptionDetails,
contentHints,
contentRestrictions,
copyRequiresWriterPermission,
createdTime,
description,
downloadRestrictions,
driveId,
explicitlyTrashed,
exportLinks,
fileExtension,
folderColorRgb,
fullFileExtension,
hasAugmentedPermissions,
hasThumbnail,
headRevisionId,
iconLink,
imageMediaMetadata,
inheritedPermissionsDisabled,
isAppAuthorized,
kind,
labelInfo,
lastModifyingUser,
linkShareMetadata,
md5Checksum,
mimeType,
modifiedByMe,
modifiedByMeTime,
modifiedTime,
originalFilename,
ownedByMe,
owners,
parents,
permissionIds,
permissions,
properties,
quotaBytesUsed,
resourceKey,
sha1Checksum,
sha256Checksum,
shared,
sharedWithMeTime,
sharingUser,
shortcutDetails,
size,
spaces,
starred,
teamDriveId,
thumbnailLink,
thumbnailVersion,
trashed,
trashedTime,
trashingUser,
version,
videoMediaMetadata,
viewedByMe,
viewedByMeTime,
viewersCanCopyContent,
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
    - name: appProperties
      value: "{{ appProperties }}"
      description: |
        A collection of arbitrary key-value pairs which are private to the requesting app.
        Entries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with a OAuth 2 client ID. You cannot use an API key to retrieve private properties.
    - name: capabilities
      description: |
        Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take. For more information, see [Understand file capabilities](https://developers.google.com/workspace/drive/api/guides/manage-sharing#capabilities).
      value:
        canAcceptOwnership: {{ canAcceptOwnership }}
        canAccessViaGenAi: {{ canAccessViaGenAi }}
        canAddChildren: {{ canAddChildren }}
        canAddFolderFromAnotherDrive: {{ canAddFolderFromAnotherDrive }}
        canAddMyDriveParent: {{ canAddMyDriveParent }}
        canChangeCopyRequiresWriterPermission: {{ canChangeCopyRequiresWriterPermission }}
        canChangeItemDownloadRestriction: {{ canChangeItemDownloadRestriction }}
        canChangeSecurityUpdateEnabled: {{ canChangeSecurityUpdateEnabled }}
        canChangeViewersCanCopyContent: {{ canChangeViewersCanCopyContent }}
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
        canStartApproval: {{ canStartApproval }}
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
    - name: contentHints
      description: |
        Additional information about the content of the file. These fields are never populated in responses.
      value:
        indexableText: "{{ indexableText }}"
        thumbnail:
          image: "{{ image }}"
          mimeType: "{{ mimeType }}"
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
            kind: "{{ kind }}"
            me: {{ me }}
            permissionId: "{{ permissionId }}"
            photoLink: "{{ photoLink }}"
          restrictionTime: "{{ restrictionTime }}"
          systemRestricted: {{ systemRestricted }}
          type: "{{ type }}"
    - name: copyRequiresWriterPermission
      value: {{ copyRequiresWriterPermission }}
      description: |
        Whether the options to copy, print, or download this file should be disabled for readers and commenters.
    - name: createdTime
      value: "{{ createdTime }}"
      description: |
        The time at which the file was created (RFC 3339 date-time).
    - name: description
      value: "{{ description }}"
      description: |
        A short description of the file.
    - name: downloadRestrictions
      description: |
        Download restrictions applied on the file.
      value:
        effectiveDownloadRestrictionWithContext:
          restrictedForReaders: {{ restrictedForReaders }}
          restrictedForWriters: {{ restrictedForWriters }}
        itemDownloadRestriction:
          restrictedForReaders: {{ restrictedForReaders }}
          restrictedForWriters: {{ restrictedForWriters }}
    - name: driveId
      value: "{{ driveId }}"
      description: |
        Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.
    - name: explicitlyTrashed
      value: {{ explicitlyTrashed }}
      description: |
        Output only. Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.
    - name: fileExtension
      value: "{{ fileExtension }}"
      description: |
        Output only. The final component of \`fullFileExtension\`. This is only available for files with binary content in Google Drive.
    - name: folderColorRgb
      value: "{{ folderColorRgb }}"
      description: |
        The color for a folder or a shortcut to a folder as an RGB hex string. The supported colors are published in the \`folderColorPalette\` field of the [\`about\`](/workspace/drive/api/reference/rest/v3/about) resource. If an unsupported color is specified, the closest color in the palette is used instead.
    - name: fullFileExtension
      value: "{{ fullFileExtension }}"
      description: |
        Output only. The full file extension extracted from the \`name\` field. May contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive. This is automatically updated when the \`name\` field changes, however it's not cleared if the new name doesn't contain a valid extension.
    - name: hasAugmentedPermissions
      value: {{ hasAugmentedPermissions }}
      description: |
        Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.
    - name: hasThumbnail
      value: {{ hasThumbnail }}
      description: |
        Output only. Whether this file has a thumbnail. This doesn't indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.
    - name: headRevisionId
      value: "{{ headRevisionId }}"
      description: |
        Output only. The ID of the file's head revision. This is currently only available for files with binary content in Google Drive.
    - name: iconLink
      value: "{{ iconLink }}"
      description: |
        Output only. A static, unauthenticated link to the file's icon.
    - name: id
      value: "{{ id }}"
      description: |
        The ID of the file.
    - name: imageMediaMetadata
      description: |
        Output only. Additional metadata about image media, if available.
      value:
        aperture: {{ aperture }}
        cameraMake: "{{ cameraMake }}"
        cameraModel: "{{ cameraModel }}"
        colorSpace: "{{ colorSpace }}"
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
        time: "{{ time }}"
        whiteBalance: "{{ whiteBalance }}"
        width: {{ width }}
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
        Output only. Identifies what kind of resource this is. Value: the fixed string \`"drive#file"\`.
      default: drive#file
    - name: labelInfo
      description: |
        Label information on the file.
      value:
        labels:
          - fields: "{{ fields }}"
            id: "{{ id }}"
            kind: "{{ kind }}"
            revisionId: "{{ revisionId }}"
    - name: lastModifyingUser
      description: |
        Information about a Drive user.
      value:
        displayName: "{{ displayName }}"
        emailAddress: "{{ emailAddress }}"
        kind: "{{ kind }}"
        me: {{ me }}
        permissionId: "{{ permissionId }}"
        photoLink: "{{ photoLink }}"
    - name: linkShareMetadata
      description: |
        Contains details about the link URLs that clients are using to refer to this item.
      value:
        securityUpdateEligible: {{ securityUpdateEligible }}
        securityUpdateEnabled: {{ securityUpdateEnabled }}
    - name: md5Checksum
      value: "{{ md5Checksum }}"
      description: |
        Output only. The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.
    - name: mimeType
      value: "{{ mimeType }}"
      description: |
        The MIME type of the file. Google Drive attempts to automatically detect an appropriate value from uploaded content, if no value is provided. The value cannot be changed unless a new revision is uploaded. If a file is created with a Google Doc MIME type, the uploaded content is imported, if possible. The supported import formats are published in the [\`about\`](/workspace/drive/api/reference/rest/v3/about) resource.
    - name: modifiedByMe
      value: {{ modifiedByMe }}
      description: |
        Output only. Whether the file has been modified by this user.
    - name: modifiedByMeTime
      value: "{{ modifiedByMeTime }}"
      description: |
        The last time the file was modified by the user (RFC 3339 date-time).
    - name: modifiedTime
      value: "{{ modifiedTime }}"
      description: |
        he last time the file was modified by anyone (RFC 3339 date-time). Note that setting modifiedTime will also update modifiedByMeTime for the user.
    - name: name
      value: "{{ name }}"
      description: |
        The name of the file. This isn't necessarily unique within a folder. Note that for immutable items such as the top-level folders of shared drives, the My Drive root folder, and the Application Data folder, the name is constant.
    - name: originalFilename
      value: "{{ originalFilename }}"
      description: |
        The original filename of the uploaded content if available, or else the original value of the \`name\` field. This is only available for files with binary content in Google Drive.
    - name: ownedByMe
      value: {{ ownedByMe }}
      description: |
        Output only. Whether the user owns the file. Not populated for items in shared drives.
    - name: owners
      description: |
        Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.
      value:
        - displayName: "{{ displayName }}"
          emailAddress: "{{ emailAddress }}"
          kind: "{{ kind }}"
          me: {{ me }}
          permissionId: "{{ permissionId }}"
          photoLink: "{{ photoLink }}"
    - name: parents
      value:
        - "{{ parents }}"
      description: |
        The ID of the parent folder containing the file. A file can only have one parent folder; specifying multiple parents isn't supported. If not specified as part of a create request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parent of the source file. Update requests must use the \`addParents\` and \`removeParents\` parameters to modify the parents list.
    - name: permissionIds
      value:
        - "{{ permissionIds }}"
      description: |
        Output only. List of permission IDs for users with access to this file.
    - name: permissions
      description: |
        Output only. The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.
      value:
        - allowFileDiscovery: {{ allowFileDiscovery }}
          deleted: {{ deleted }}
          displayName: "{{ displayName }}"
          domain: "{{ domain }}"
          emailAddress: "{{ emailAddress }}"
          expirationTime: "{{ expirationTime }}"
          id: "{{ id }}"
          inheritedPermissionsDisabled: {{ inheritedPermissionsDisabled }}
          kind: "{{ kind }}"
          pendingOwner: {{ pendingOwner }}
          permissionDetails: "{{ permissionDetails }}"
          photoLink: "{{ photoLink }}"
          role: "{{ role }}"
          teamDrivePermissionDetails: "{{ teamDrivePermissionDetails }}"
          type: "{{ type }}"
          view: "{{ view }}"
    - name: properties
      value: "{{ properties }}"
      description: |
        A collection of arbitrary key-value pairs which are visible to all apps.
        Entries with null values are cleared in update and copy requests.
    - name: quotaBytesUsed
      value: "{{ quotaBytesUsed }}"
      description: |
        Output only. The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with \`keepForever\` enabled.
    - name: resourceKey
      value: "{{ resourceKey }}"
      description: |
        Output only. A key needed to access the item via a shared link.
    - name: sha1Checksum
      value: "{{ sha1Checksum }}"
      description: |
        Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.
    - name: sha256Checksum
      value: "{{ sha256Checksum }}"
      description: |
        Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.
    - name: shared
      value: {{ shared }}
      description: |
        Output only. Whether the file has been shared. Not populated for items in shared drives.
    - name: sharedWithMeTime
      value: "{{ sharedWithMeTime }}"
      description: |
        The time at which the file was shared with the user, if applicable (RFC 3339 date-time).
    - name: sharingUser
      description: |
        Information about a Drive user.
      value:
        displayName: "{{ displayName }}"
        emailAddress: "{{ emailAddress }}"
        kind: "{{ kind }}"
        me: {{ me }}
        permissionId: "{{ permissionId }}"
        photoLink: "{{ photoLink }}"
    - name: shortcutDetails
      description: |
        Information about a shortcut file.
      value:
        targetId: "{{ targetId }}"
        targetMimeType: "{{ targetMimeType }}"
        targetResourceKey: "{{ targetResourceKey }}"
    - name: size
      value: "{{ size }}"
      description: |
        Output only. Size in bytes of blobs and Google Workspace editor files. Won't be populated for files that have no size, like shortcuts and folders.
    - name: spaces
      value:
        - "{{ spaces }}"
      description: |
        Output only. The list of spaces which contain the file. The currently supported values are \`drive\`, \`appDataFolder\`, and \`photos\`.
    - name: starred
      value: {{ starred }}
      description: |
        Whether the user has starred the file.
    - name: teamDriveId
      value: "{{ teamDriveId }}"
      description: |
        Deprecated: Output only. Use \`driveId\` instead.
    - name: thumbnailLink
      value: "{{ thumbnailLink }}"
      description: |
        Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Not intended for direct usage on web applications due to [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policies. Consider using a proxy server. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in \`files.thumbnailLink\` must be fetched using a credentialed request.
    - name: thumbnailVersion
      value: "{{ thumbnailVersion }}"
      description: |
        Output only. The thumbnail version for use in thumbnail cache invalidation.
    - name: trashed
      value: {{ trashed }}
      description: |
        Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner may trash a file, but other users can still access the file in the owner's trash until it's permanently deleted.
    - name: trashedTime
      value: "{{ trashedTime }}"
      description: |
        The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.
    - name: trashingUser
      description: |
        Information about a Drive user.
      value:
        displayName: "{{ displayName }}"
        emailAddress: "{{ emailAddress }}"
        kind: "{{ kind }}"
        me: {{ me }}
        permissionId: "{{ permissionId }}"
        photoLink: "{{ photoLink }}"
    - name: version
      value: "{{ version }}"
      description: |
        Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.
    - name: videoMediaMetadata
      description: |
        Output only. Additional metadata about video media. This may not be available immediately upon upload.
      value:
        durationMillis: "{{ durationMillis }}"
        height: {{ height }}
        width: {{ width }}
    - name: viewedByMe
      value: {{ viewedByMe }}
      description: |
        Output only. Whether the file has been viewed by this user.
    - name: viewedByMeTime
      value: "{{ viewedByMeTime }}"
      description: |
        The last time the file was viewed by the user (RFC 3339 date-time).
    - name: viewersCanCopyContent
      value: {{ viewersCanCopyContent }}
      description: |
        Deprecated: Use \`copyRequiresWriterPermission\` instead.
    - name: webContentLink
      value: "{{ webContentLink }}"
      description: |
        Output only. A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.
    - name: webViewLink
      value: "{{ webViewLink }}"
      description: |
        Output only. A link for opening the file in a relevant Google editor or viewer in a browser.
    - name: writersCanShare
      value: {{ writersCanShare }}
      description: |
        Whether users with only \`writer\` permission can modify the file's permissions. Not populated for items in shared drives.
    - name: enforce_single_parent
      value: {{ enforce_single_parent }}
    - name: ignore_default_visibility
      value: {{ ignore_default_visibility }}
    - name: include_labels
      value: "{{ include_labels }}"
    - name: include_permissions_for_view
      value: "{{ include_permissions_for_view }}"
    - name: keep_revision_forever
      value: {{ keep_revision_forever }}
    - name: ocr_language
      value: "{{ ocr_language }}"
    - name: supports_all_drives
      value: {{ supports_all_drives }}
    - name: supports_team_drives
      value: {{ supports_team_drives }}
    - name: use_content_as_indexable_text
      value: {{ use_content_as_indexable_text }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

 Updates a file's metadata, content, or both. When calling this method, only populate fields in the request that you want to modify. When updating fields, some fields might be changed automatically, such as `modifiedDate`. This method supports patch semantics. This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:* `*/*` (Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information, see [Google Workspace and Google Drive supported MIME types](https://developers.google.com/workspace/drive/api/guides/mime-types).) For more information on uploading files, see [Upload file data](https://developers.google.com/workspace/drive/api/guides/manage-uploads).

```sql
UPDATE googleworkspace.drivev3.files
SET 
data__appProperties = '{{ appProperties }}',
data__capabilities = '{{ capabilities }}',
data__clientEncryptionDetails = '{{ clientEncryptionDetails }}',
data__contentHints = '{{ contentHints }}',
data__contentRestrictions = '{{ contentRestrictions }}',
data__copyRequiresWriterPermission = {{ copyRequiresWriterPermission }},
data__createdTime = '{{ createdTime }}',
data__description = '{{ description }}',
data__downloadRestrictions = '{{ downloadRestrictions }}',
data__driveId = '{{ driveId }}',
data__explicitlyTrashed = {{ explicitlyTrashed }},
data__fileExtension = '{{ fileExtension }}',
data__folderColorRgb = '{{ folderColorRgb }}',
data__fullFileExtension = '{{ fullFileExtension }}',
data__hasAugmentedPermissions = {{ hasAugmentedPermissions }},
data__hasThumbnail = {{ hasThumbnail }},
data__headRevisionId = '{{ headRevisionId }}',
data__iconLink = '{{ iconLink }}',
data__id = '{{ id }}',
data__imageMediaMetadata = '{{ imageMediaMetadata }}',
data__inheritedPermissionsDisabled = {{ inheritedPermissionsDisabled }},
data__isAppAuthorized = {{ isAppAuthorized }},
data__kind = '{{ kind }}',
data__labelInfo = '{{ labelInfo }}',
data__lastModifyingUser = '{{ lastModifyingUser }}',
data__linkShareMetadata = '{{ linkShareMetadata }}',
data__md5Checksum = '{{ md5Checksum }}',
data__mimeType = '{{ mimeType }}',
data__modifiedByMe = {{ modifiedByMe }},
data__modifiedByMeTime = '{{ modifiedByMeTime }}',
data__modifiedTime = '{{ modifiedTime }}',
data__name = '{{ name }}',
data__originalFilename = '{{ originalFilename }}',
data__ownedByMe = {{ ownedByMe }},
data__owners = '{{ owners }}',
data__parents = '{{ parents }}',
data__permissionIds = '{{ permissionIds }}',
data__permissions = '{{ permissions }}',
data__properties = '{{ properties }}',
data__quotaBytesUsed = '{{ quotaBytesUsed }}',
data__resourceKey = '{{ resourceKey }}',
data__sha1Checksum = '{{ sha1Checksum }}',
data__sha256Checksum = '{{ sha256Checksum }}',
data__shared = {{ shared }},
data__sharedWithMeTime = '{{ sharedWithMeTime }}',
data__sharingUser = '{{ sharingUser }}',
data__shortcutDetails = '{{ shortcutDetails }}',
data__size = '{{ size }}',
data__spaces = '{{ spaces }}',
data__starred = {{ starred }},
data__teamDriveId = '{{ teamDriveId }}',
data__thumbnailLink = '{{ thumbnailLink }}',
data__thumbnailVersion = '{{ thumbnailVersion }}',
data__trashed = {{ trashed }},
data__trashedTime = '{{ trashedTime }}',
data__trashingUser = '{{ trashingUser }}',
data__version = '{{ version }}',
data__videoMediaMetadata = '{{ videoMediaMetadata }}',
data__viewedByMe = {{ viewedByMe }},
data__viewedByMeTime = '{{ viewedByMeTime }}',
data__viewersCanCopyContent = {{ viewersCanCopyContent }},
data__webContentLink = '{{ webContentLink }}',
data__webViewLink = '{{ webViewLink }}',
data__writersCanShare = {{ writersCanShare }}
WHERE 
file_id = '{{ file_id }}' --required
AND add_parents = '{{ add_parents}}'
AND enforce_single_parent = {{ enforce_single_parent}}
AND include_labels = '{{ include_labels}}'
AND include_permissions_for_view = '{{ include_permissions_for_view}}'
AND keep_revision_forever = {{ keep_revision_forever}}
AND ocr_language = '{{ ocr_language}}'
AND remove_parents = '{{ remove_parents}}'
AND supports_all_drives = {{ supports_all_drives}}
AND supports_team_drives = {{ supports_team_drives}}
AND use_content_as_indexable_text = {{ use_content_as_indexable_text}}
RETURNING
id,
name,
appProperties,
capabilities,
clientEncryptionDetails,
contentHints,
contentRestrictions,
copyRequiresWriterPermission,
createdTime,
description,
downloadRestrictions,
driveId,
explicitlyTrashed,
exportLinks,
fileExtension,
folderColorRgb,
fullFileExtension,
hasAugmentedPermissions,
hasThumbnail,
headRevisionId,
iconLink,
imageMediaMetadata,
inheritedPermissionsDisabled,
isAppAuthorized,
kind,
labelInfo,
lastModifyingUser,
linkShareMetadata,
md5Checksum,
mimeType,
modifiedByMe,
modifiedByMeTime,
modifiedTime,
originalFilename,
ownedByMe,
owners,
parents,
permissionIds,
permissions,
properties,
quotaBytesUsed,
resourceKey,
sha1Checksum,
sha256Checksum,
shared,
sharedWithMeTime,
sharingUser,
shortcutDetails,
size,
spaces,
starred,
teamDriveId,
thumbnailLink,
thumbnailVersion,
trashed,
trashedTime,
trashingUser,
version,
videoMediaMetadata,
viewedByMe,
viewedByMeTime,
viewersCanCopyContent,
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

Permanently deletes a file owned by the user without moving it to the trash. For more information, see [Trash or delete files and folders](https://developers.google.com/workspace/drive/api/guides/delete). If the file belongs to a shared drive, the user must be an `organizer` on the parent folder. If the target is a folder, all descendants owned by the user are also deleted.

```sql
DELETE FROM googleworkspace.drivev3.files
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
        { label: 'download', value: 'download' },
        { label: 'empty_trash', value: 'empty_trash' },
        { label: 'export', value: 'export' },
        { label: 'generate_cse_token', value: 'generate_cse_token' },
        { label: 'generate_ids', value: 'generate_ids' },
        { label: 'modify_labels', value: 'modify_labels' },
        { label: 'watch', value: 'watch' }
    ]}
>
<TabItem value="copy">

Creates a copy of a file and applies any requested updates with patch semantics. For more information, see [Create and manage files](https://developers.google.com/workspace/drive/api/guides/create-file).

```sql
EXEC googleworkspace.drivev3.files.copy 
@fileId='{{ fileId }}' --required, 
@enforceSingleParent={{ enforceSingleParent }}, 
@ignoreDefaultVisibility={{ ignoreDefaultVisibility }}, 
@includeLabels='{{ includeLabels }}', 
@includePermissionsForView='{{ includePermissionsForView }}', 
@keepRevisionForever={{ keepRevisionForever }}, 
@ocrLanguage='{{ ocrLanguage }}', 
@supportsAllDrives={{ supportsAllDrives }}, 
@supportsTeamDrives={{ supportsTeamDrives }} 
@@json=
'{
"appProperties": "{{ appProperties }}", 
"capabilities": "{{ capabilities }}", 
"clientEncryptionDetails": "{{ clientEncryptionDetails }}", 
"contentHints": "{{ contentHints }}", 
"contentRestrictions": "{{ contentRestrictions }}", 
"copyRequiresWriterPermission": {{ copyRequiresWriterPermission }}, 
"createdTime": "{{ createdTime }}", 
"description": "{{ description }}", 
"downloadRestrictions": "{{ downloadRestrictions }}", 
"driveId": "{{ driveId }}", 
"explicitlyTrashed": {{ explicitlyTrashed }}, 
"fileExtension": "{{ fileExtension }}", 
"folderColorRgb": "{{ folderColorRgb }}", 
"fullFileExtension": "{{ fullFileExtension }}", 
"hasAugmentedPermissions": {{ hasAugmentedPermissions }}, 
"hasThumbnail": {{ hasThumbnail }}, 
"headRevisionId": "{{ headRevisionId }}", 
"iconLink": "{{ iconLink }}", 
"id": "{{ id }}", 
"imageMediaMetadata": "{{ imageMediaMetadata }}", 
"inheritedPermissionsDisabled": {{ inheritedPermissionsDisabled }}, 
"isAppAuthorized": {{ isAppAuthorized }}, 
"kind": "{{ kind }}", 
"labelInfo": "{{ labelInfo }}", 
"lastModifyingUser": "{{ lastModifyingUser }}", 
"linkShareMetadata": "{{ linkShareMetadata }}", 
"md5Checksum": "{{ md5Checksum }}", 
"mimeType": "{{ mimeType }}", 
"modifiedByMe": {{ modifiedByMe }}, 
"modifiedByMeTime": "{{ modifiedByMeTime }}", 
"modifiedTime": "{{ modifiedTime }}", 
"name": "{{ name }}", 
"originalFilename": "{{ originalFilename }}", 
"ownedByMe": {{ ownedByMe }}, 
"owners": "{{ owners }}", 
"parents": "{{ parents }}", 
"permissionIds": "{{ permissionIds }}", 
"permissions": "{{ permissions }}", 
"properties": "{{ properties }}", 
"quotaBytesUsed": "{{ quotaBytesUsed }}", 
"resourceKey": "{{ resourceKey }}", 
"sha1Checksum": "{{ sha1Checksum }}", 
"sha256Checksum": "{{ sha256Checksum }}", 
"shared": {{ shared }}, 
"sharedWithMeTime": "{{ sharedWithMeTime }}", 
"sharingUser": "{{ sharingUser }}", 
"shortcutDetails": "{{ shortcutDetails }}", 
"size": "{{ size }}", 
"spaces": "{{ spaces }}", 
"starred": {{ starred }}, 
"teamDriveId": "{{ teamDriveId }}", 
"thumbnailLink": "{{ thumbnailLink }}", 
"thumbnailVersion": "{{ thumbnailVersion }}", 
"trashed": {{ trashed }}, 
"trashedTime": "{{ trashedTime }}", 
"trashingUser": "{{ trashingUser }}", 
"version": "{{ version }}", 
"videoMediaMetadata": "{{ videoMediaMetadata }}", 
"viewedByMe": {{ viewedByMe }}, 
"viewedByMeTime": "{{ viewedByMeTime }}", 
"viewersCanCopyContent": {{ viewersCanCopyContent }}, 
"webContentLink": "{{ webContentLink }}", 
"webViewLink": "{{ webViewLink }}", 
"writersCanShare": {{ writersCanShare }}
}'
;
```
</TabItem>
<TabItem value="download">

Downloads the content of a file. For more information, see [Download and export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads). Operations are valid for 24 hours from the time of creation.

```sql
EXEC googleworkspace.drivev3.files.download 
@fileId='{{ fileId }}' --required, 
@mimeType='{{ mimeType }}', 
@revisionId='{{ revisionId }}'
;
```
</TabItem>
<TabItem value="empty_trash">

Permanently deletes all of the user's trashed files. For more information, see [Trash or delete files and folders](https://developers.google.com/workspace/drive/api/guides/delete).

```sql
EXEC googleworkspace.drivev3.files.empty_trash 
@driveId='{{ driveId }}', 
@enforceSingleParent={{ enforceSingleParent }}
;
```
</TabItem>
<TabItem value="export">

Exports a Google Workspace document to the requested MIME type and returns exported byte content. For more information, see [Download and export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads). Note that the exported content is limited to 10 MB.

```sql
EXEC googleworkspace.drivev3.files.export 
@fileId='{{ fileId }}' --required, 
@mimeType='{{ mimeType }}' --required
;
```
</TabItem>
<TabItem value="generate_cse_token">

Generates a CSE token which can be used to create or update CSE files.

```sql
EXEC googleworkspace.drivev3.files.generate_cse_token 
@fileId='{{ fileId }}', 
@parent='{{ parent }}'
;
```
</TabItem>
<TabItem value="generate_ids">

Generates a set of file IDs which can be provided in create or copy requests. For more information, see [Create and manage files](https://developers.google.com/workspace/drive/api/guides/create-file).

```sql
EXEC googleworkspace.drivev3.files.generate_ids 
@count='{{ count }}', 
@space='{{ space }}', 
@type='{{ type }}'
;
```
</TabItem>
<TabItem value="modify_labels">

Modifies the set of labels applied to a file. For more information, see [Set a label field on a file](https://developers.google.com/workspace/drive/api/guides/set-label). Returns a list of the labels that were added or modified.

```sql
EXEC googleworkspace.drivev3.files.modify_labels 
@fileId='{{ fileId }}' --required 
@@json=
'{
"kind": "{{ kind }}", 
"labelModifications": "{{ labelModifications }}"
}'
;
```
</TabItem>
<TabItem value="watch">

Subscribes to changes to a file. For more information, see [Notifications for resource changes](https://developers.google.com/workspace/drive/api/guides/push).

```sql
EXEC googleworkspace.drivev3.files.watch 
@fileId='{{ fileId }}' --required, 
@acknowledgeAbuse={{ acknowledgeAbuse }}, 
@includeLabels='{{ includeLabels }}', 
@includePermissionsForView='{{ includePermissionsForView }}', 
@supportsAllDrives={{ supportsAllDrives }}, 
@supportsTeamDrives={{ supportsTeamDrives }} 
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
